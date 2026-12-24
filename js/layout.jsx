// Shared by EVERY page of the site (home, /pages/*, /blog/*).
// Load it first:  <script type="text/babel" src="/js/layout.jsx"></script>
// Then the page's own script calls renderPage(MyPage).
const { useState, useEffect, useLayoutEffect, useRef } = React;

// Change this to the address that should receive direct emails (CV, community, newsletter).
const CONTACT_EMAIL = 'contacto@lameyer.net';

// Google Apps Script that stores contact form submissions in Google Sheets.
const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzaqYJQIIWYBcbq0FCo38ulhTuYxGZxVVUOv1CklQ9mEJ_hheLsjvL3CYG9YUdfRDYl/exec';

// Header links. Every page lives in its own folder with an index.html.
// /pages/stack/ is not in the menu: it is part of Comunidad (Canales), so `also` keeps Comunidad highlighted there.
const NAV_LINKS = [
    { href: '/pages/development/', label: 'Desarrollo' },
    { href: '/pages/components/', label: 'Componentes' },
    { href: '/pages/community/', label: 'Comunidad', also: ['/pages/stack/'] },
    { href: '/blog/', label: 'Blog' },
];

const isActive = (link) => [link.href, ...(link.also || [])].some(href => window.location.pathname.startsWith(href.replace(/\/$/, '')));

// --- COUNTRY (flags in the header): Spain or Mexico, both in Spanish ---
// The flag picks the shop currency (EUR or MXN, read by useCurrency in js/tienda.jsx).
// Until the visitor clicks a flag, the closest available country is guessed: first from the browser's time zone
// (instant, offline), then corrected with an IP geo-location lookup that is cached in localStorage ('lm-geo').
// A clicked flag is remembered in 'lm-locale' and always wins over the guess.
const FlagES = () => (
    <svg viewBox="0 0 30 20" aria-hidden="true">
        <rect width="30" height="20" fill="#aa151b" />
        <rect y="5" width="30" height="10" fill="#f1bf00" />
    </svg>
);
const FlagMX = () => (
    <svg viewBox="0 0 30 20" aria-hidden="true">
        <rect width="30" height="20" fill="#fff" />
        <rect width="10" height="20" fill="#006847" />
        <rect x="20" width="10" height="20" fill="#ce1126" />
        <ellipse cx="15" cy="10" rx="2.6" ry="2.9" fill="#8c6d2c" />
        <path d="M12.4 11.6q2.6 2.2 5.2 0" fill="none" stroke="#006847" strokeWidth="0.8" />
    </svg>
);
const LOCALES = [
    { id: 'es-ES', country: 'ES', currency: 'EUR', label: 'España', Flag: FlagES, point: [40.42, -3.70] },    // Madrid
    { id: 'es-MX', country: 'MX', currency: 'MXN', label: 'México', Flag: FlagMX, point: [19.43, -99.13] },   // Mexico City
];
const LOCALE_KEY = 'lm-locale';
const GEO_KEY = 'lm-geo';
const GEO_URL = 'https://get.geojs.io/v1/ip/geo.json';

const localeById = (id) => LOCALES.find(l => l.id === id) || null;
const readKey = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };
const writeKey = (key, value) => { try { localStorage.setItem(key, value); } catch (e) {} };

// Great-circle distance in km between two [lat, lon] points.
const distanceKm = ([lat1, lon1], [lat2, lon2]) => {
    const rad = (d) => d * Math.PI / 180;
    const a = Math.sin(rad(lat2 - lat1) / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(a));
};
const closestLocale = (point) => LOCALES.reduce((best, l) => (distanceKm(point, l.point) < distanceKm(point, best.point) ? l : best));

// Offline first guess: the Americas and the Pacific are closer to Mexico, the rest of the world to Spain.
const guessFromTimeZone = () => {
    let tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    return localeById(/^(America|Pacific)\//.test(tz) ? 'es-MX' : 'es-ES');
};

let currentLocale = localeById(readKey(LOCALE_KEY)) || localeById(readKey(GEO_KEY)) || guessFromTimeZone();

const setLocale = (locale) => {
    currentLocale = locale;
    window.dispatchEvent(new CustomEvent('lm-locale', { detail: locale }));
};

// Clicking a flag: remember it and update every component on the page (no reload needed).
const chooseLocale = (locale) => {
    writeKey(LOCALE_KEY, locale.id);
    setLocale(locale);
};

// Current country; re-renders when a flag is clicked here or in another tab, or when geo-location corrects the guess.
const useLocale = () => {
    const [locale, set] = useState(currentLocale);
    useEffect(() => {
        const onLocale = (e) => set(e.detail);
        const onStorage = (e) => { if (e.key === LOCALE_KEY && localeById(e.newValue)) setLocale(localeById(e.newValue)); };
        window.addEventListener('lm-locale', onLocale);
        window.addEventListener('storage', onStorage);
        set(currentLocale);
        return () => { window.removeEventListener('lm-locale', onLocale); window.removeEventListener('storage', onStorage); };
    }, []);
    return locale;
};

// Runs once per page load: geo-locate only when no flag was clicked and no earlier lookup is cached.
(() => {
    // The site used to offer English through Google Translate; drop its leftover cookie so no page gets translated.
    const host = window.location.hostname;
    [`; path=/`, host.includes('.') ? `; path=/; domain=.${host.replace(/^www\./, '')}` : null]
        .filter(Boolean)
        .forEach(scope => { document.cookie = `googtrans=${scope}; expires=Thu, 01 Jan 1970 00:00:00 GMT`; });

    if (localeById(readKey(LOCALE_KEY)) || localeById(readKey(GEO_KEY))) return;
    fetch(GEO_URL)
        .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
        .then(geo => {
            const lat = parseFloat(geo.latitude), lon = parseFloat(geo.longitude);
            const locale = LOCALES.find(l => l.country === geo.country_code)
                || (Number.isFinite(lat) && Number.isFinite(lon) ? closestLocale([lat, lon]) : null);
            if (!locale) return;
            writeKey(GEO_KEY, locale.id);
            if (!localeById(readKey(LOCALE_KEY)) && locale.id !== currentLocale.id) setLocale(locale);
        })
        .catch(() => {}); // keep the time-zone guess
})();

const LanguageSwitcher = ({ withLabels = false }) => {
    const current = useLocale();
    return (
        <div className={`flex items-center ${withLabels ? 'flex-wrap justify-center gap-3' : 'gap-1.5'}`} role="group" aria-label="País y divisa">
            {LOCALES.map(locale => {
                const active = current.id === locale.id;
                return (
                    <button
                        key={locale.id}
                        onClick={() => !active && chooseLocale(locale)}
                        aria-pressed={active}
                        title={`${locale.label} · ${locale.currency}`}
                        aria-label={`${locale.label} (${locale.currency})`}
                        className={withLabels
                            ? `flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-bold transition-colors ${active ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-700 hover:border-blue-500'}`
                            : `p-0.5 rounded-md transition-all ${active ? 'ring-2 ring-blue-600 ring-offset-1' : 'opacity-60 hover:opacity-100'}`}
                    >
                        <span className="block w-6 h-4 rounded-[3px] overflow-hidden shadow-sm border border-black/10 [&>svg]:w-full [&>svg]:h-full"><locale.Flag /></span>
                        {withLabels && `${locale.label} · ${locale.currency}`}
                    </button>
                );
            })}
        </div>
    );
};

// --- POP-UP TEXT ---
const TXT = {
    login: 'Iniciar sesión', signup: 'Crear cuenta', account: 'Mi cuenta', logout: 'Cerrar sesión', close: 'Cerrar',
    name: 'Nombre', email: 'Email', password: 'Contraseña', passwordHint: 'Mínimo 12 caracteres, con mayúsculas, minúsculas y números',
    withGoogle: 'Continuar con Google', orEmail: 'o con tu email',
    forgot: '¿Olvidaste tu contraseña?', resetTitle: 'Recuperar acceso', resetIntro: 'Te enviaremos un enlace para elegir una contraseña nueva.',
    resetSend: 'Enviar enlace', resetSent: 'Si existe una cuenta con ese email, recibirás un enlace en unos minutos.', back: 'Volver',
    checkEmailTitle: 'Revisa tu correo', checkEmail: 'Te enviamos un enlace de confirmación a', checkEmailHint: 'Ábrelo en este mismo navegador para entrar directamente.',
    settings: 'Ajustes de la cuenta', privacyNote: 'Al crear tu cuenta aceptas los', terms: 'términos y condiciones',
    loginIntro: 'Accede a tu cuenta de Lameyer.', signupIntro: 'Crea tu cuenta para guardar tus pedidos y proyectos.',
    noAccount: '¿No tienes cuenta?', haveAccount: '¿Ya tienes cuenta?', loggedInAs: 'Has iniciado sesión como',
        working: 'Procesando...',
    cookiesTitle: 'Usamos cookies',
    cookiesText: 'Usamos cookies necesarias para que la web funcione (país, carrito, sesión). Con tu permiso, también usaremos cookies para medir y mejorar la web.',
    cookiesAccept: 'Aceptar todas', cookiesReject: 'Solo necesarias', cookiesMore: 'Más información',
};

// --- ACCOUNTS (login / sign up) · Supabase Auth ---
// Project kcxjeinzwcpgfuolxadt. The URL and the PUBLISHABLE key are public by design: what a visitor can read or write
// is decided by Row Level Security in the database (supabase/migrations/). The secret key never comes near this file.
// supabase-js is loaded on demand (pinned + SRI) only when it is needed: a stored session, a ?code= return from
// Google/email, an access-gated page or the pop-up being opened. Pages without accounts stay light.
// Full notes: _interno/deployed/src/v1.1.0.html · Academy L4 «Social Login & RLS».
const SUPABASE_URL = 'https://kcxjeinzwcpgfuolxadt.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_UcZO-7XNSe8XnfG7WNyOBw_lPjTx9A7';   // rotated 2026-11-07: if this key is deleted in Supabase, every login fails
const SUPABASE_JS = {
    src: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/dist/umd/supabase.js',
    integrity: 'sha384-TcHRA3zBbn+Lexh5n+Oil4guNPOS3rjNDpGRAN46u/s/mB2IZ50ceC6TYDU2yvgK',
};
const SESSION_KEY = 'sb-kcxjeinzwcpgfuolxadt-auth-token';   // where supabase-js keeps the session (localStorage)
const ACCOUNT_PATH = '/cuenta/';                             // every email link and OAuth return lands here (exact URL in Supabase)
const RETURN_KEY = 'lm-volver';                              // sessionStorage: page to go back to after /cuenta/
const RECOVERY_KEY = 'lm-recuperar';                         // localStorage: time a reset link was requested here

// A failed email link (expired, already used, opened by a mail scanner) comes back from Supabase /verify to the Site URL
// with the error in the #hash (https://lameyer.net/#error=access_denied&error_code=otp_expired…). Hand it to /cuenta/,
// which explains it and offers a new link, instead of leaving the visitor on the home page with nothing said.
try {
    const h = new URLSearchParams(window.location.hash.slice(1));
    if (h.get('error_code') || h.get('error')) {
        const q = new URLSearchParams();
        ['error', 'error_code', 'error_description'].forEach(k => h.get(k) && q.set(k, h.get(k)));
        window.location.replace(`${ACCOUNT_PATH}?${q}`);
    }
} catch (e) {}

// The old staging accounts (password hashes in this browser) are retired: remove them once.
try { localStorage.removeItem('lm-users'); localStorage.removeItem('lm-session'); } catch (e) {}

const AUTH_ERRORS = [
    [/invalid login credentials/i, 'Email o contraseña incorrectos.'],
    [/email not confirmed/i, 'Confirma tu email: te enviamos un enlace al registrarte.'],
    [/already registered|already been registered/i, 'Ya existe una cuenta con ese email.'],
    // Supabase "weak_password": length → "should be at least N characters"; classes → "at least one character of each: <sets>".
    // The sets listed are the ones the project requires (Authentication → Email → Password requirements), so the text follows the panel.
    [/should be at least (\d+) characters/i, (m) => `La contraseña debe tener al menos ${m[1]} caracteres.`],
    [/at least one character of each/i, (m, msg) => {
        const sets = [/[a-z]{5}/.test(msg) && 'minúsculas', /[A-Z]{5}/.test(msg) && 'mayúsculas', /0123/.test(msg) && 'números', /[!@#$%^&*]/.test(msg) && 'símbolos'].filter(Boolean);
        return `La contraseña debe incluir ${sets.length > 1 ? sets.slice(0, -1).join(', ') + ' y ' + sets[sets.length - 1] : sets[0] || 'más tipos de caracteres'}.`;
    }],
    [/weak password|weak_password|password is too weak/i, 'La contraseña es demasiado débil. Usa una más larga y variada.'],
    [/pwned|leaked|compromised/i, 'Esa contraseña apareció en una filtración conocida. Elige otra.'],
    [/rate limit|too many|security purposes/i, 'Demasiados intentos. Espera un minuto y vuelve a probar.'],
    [/captcha/i, 'No se pudo verificar que eres una persona. Recarga la página.'],
    [/current.?password.*(required|missing)|(required|missing).*current.?password/i, 'Escribe tu contraseña actual.'],
    [/current.?password/i, 'La contraseña actual no es correcta.'],
    [/reauthenticat|recent login|nonce/i, 'Por seguridad, cierra sesión y vuelve a entrar antes de cambiar la contraseña.'],
    [/same password|different from the old/i, 'La nueva contraseña debe ser distinta de la actual.'],
    [/provider is not enabled|unsupported provider/i, 'Ese método de acceso no está disponible todavía.'],
    [/failed to fetch|network/i, 'Sin conexión con el servidor de cuentas. Revisa tu conexión.'],
    [/unregistered api key|invalid api key|no api key/i, 'El servicio de cuentas no está disponible ahora mismo. Inténtalo más tarde.'],
    [/error sending|sending.*email|not authorized|smtp/i, 'No pudimos enviar el correo de confirmación. Inténtalo más tarde.'],
    [/database error/i, 'No se pudo crear la cuenta. Inténtalo más tarde.'],
];
const authError = (err) => {
    const msg = (err && err.message) || '';
    console.error('[lameyer] Supabase Auth:', (err && (err.code || err.status)) || '', msg);   // raw cause for diagnosis (no tokens in it)
    const hit = AUTH_ERRORS.find(([re]) => re.test(msg));
    if (!hit) return new Error('No se pudo completar la operación. Inténtalo de nuevo.');
    return new Error(typeof hit[1] === 'function' ? hit[1](msg.match(hit[0]), msg) : hit[1]);
};

let supabaseClientPromise = null;
const loadSupabase = () => supabaseClientPromise || (supabaseClientPromise = new Promise((resolve, reject) => {
    const make = () => resolve(window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true, autoRefreshToken: true },
    }));
    if (window.supabase && window.supabase.createClient) return make();
    const tag = document.createElement('script');
    tag.src = SUPABASE_JS.src;
    tag.integrity = SUPABASE_JS.integrity;
    tag.crossOrigin = 'anonymous';
    tag.onload = make;
    tag.onerror = () => { supabaseClientPromise = null; reject(new Error('Sin conexión con el servidor de cuentas. Revisa tu conexión.')); };
    document.head.appendChild(tag);
}));

// User object the whole site uses: { id, name, email, providers }. Display only; decisions are made by RLS.
const toUser = (u) => u ? {
    id: u.id,
    email: u.email || '',
    name: (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || (u.email || '').split('@')[0] || 'Cuenta',
    providers: (u.app_metadata && u.app_metadata.providers) || [],
} : null;

// Which sign-in methods are switched on in Supabase (Authentication → Sign In / Providers). Buttons appear only for those.
let providersPromise = null;
const loadProviders = () => providersPromise || (providersPromise = fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } })
    .then(r => r.ok ? r.json() : { external: {} })
    .then(s => ({ google: !!s.external.google, email: !!s.external.email, signup: !s.disable_signup }))
    .catch(() => ({ google: false, email: true, signup: true })));

const rememberReturn = () => {
    const here = window.location.pathname + window.location.search + window.location.hash;
    if (!here.startsWith(ACCOUNT_PATH)) { try { sessionStorage.setItem(RETURN_KEY, here); } catch (e) {} }
};
const accountUrl = () => `${window.location.origin}${ACCOUNT_PATH}`;

const auth = {
    // Instant guess from the stored session, so the header shows the name without waiting. Never used for access.
    current: () => {
        try {
            const raw = localStorage.getItem(SESSION_KEY);
            const s = raw && JSON.parse(raw);
            return s && s.user ? toUser(s.user) : null;
        } catch (e) { return null; }
    },
    // Load the client only when an account can be involved on this page.
    needed: () => {
        try { if (localStorage.getItem(SESSION_KEY)) return true; } catch (e) {}
        return /[?&](code|error_description|token_hash)=/.test(window.location.search) || window.location.pathname.startsWith(ACCOUNT_PATH);
    },
    client: loadSupabase,
    providers: loadProviders,
    // Asks the Auth server (getUser), so a revoked or expired session shows as logged out.
    verify: async () => {
        const sb = await loadSupabase();
        const { data, error } = await sb.auth.getUser();
        return error ? null : toUser(data.user);
    },
    onChange: async (callback) => {
        const sb = await loadSupabase();
        const { data } = sb.auth.onAuthStateChange((_event, session) => callback(toUser(session && session.user)));
        return () => data.subscription.unsubscribe();
    },
    // → { user } when logged in at once, or { pending: email } when Supabase sent a confirmation link first.
    signup: async ({ name, email, password }) => {
        const sb = await loadSupabase();
        rememberReturn();
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: accountUrl() } });
        if (error) throw authError(error);
        // An existing confirmed email comes back with no identities (Supabase hides that the account exists).
        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) return { pending: email };
        return data.session ? { user: toUser(data.user) } : { pending: email };
    },
    login: async ({ email, password }) => {
        const sb = await loadSupabase();
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw authError(error);
        return { user: toUser(data.user) };
    },
    // Only Google (+ email/password). The browser leaves the site and comes back to /cuenta/?code=… (exact Redirect URL).
    // Google sends openid email profile by default.
    oauth: async (provider = 'google') => {
        const sb = await loadSupabase();
        rememberReturn();
        const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: accountUrl(), queryParams: { prompt: 'select_account' } } });
        if (error) throw authError(error);
    },
    resetPassword: async (email) => {
        const sb = await loadSupabase();
        // The email (supabase/templates/recuperar.html) links straight to /cuenta/?token_hash=…&type=recovery and /cuenta/
        // verifies it with JS, so a mail scanner that opens the link cannot use it up, and it works on any device.
        // redirectTo + RECOVERY_KEY remain the fallback for the default template (?code=, same browser only).
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: accountUrl() });
        if (error) throw authError(error);
        try { localStorage.setItem(RECOVERY_KEY, String(Date.now())); } catch (e) {}
    },
    logout: async (scope = 'local') => {
        try { const sb = await loadSupabase(); await sb.auth.signOut({ scope }); }
        catch (e) { try { localStorage.removeItem(SESSION_KEY); } catch (e2) {} }
    },
};

const GoogleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
);
// "Continuar con Google". Shown only when Google is enabled in Supabase; otherwise nothing is rendered.
const SocialButtons = ({ onError }) => {
    const [providers, setProviders] = useState(null);
    const [busy, setBusy] = useState('');
    useEffect(() => { let alive = true; loadProviders().then(p => alive && setProviders(p)); return () => { alive = false; }; }, []);
    if (!providers || !providers.google) return null;
    const go = async (provider) => {
        setBusy(provider);
        try { await auth.oauth(provider); } catch (err) { onError(err.message); setBusy(''); }
    };
    const btn = "w-full flex items-center justify-center gap-3 py-3.5 rounded-full border border-gray-200 bg-white text-gray-800 font-bold text-sm hover:border-blue-500 transition-colors disabled:opacity-60";
    return (
        <div className="space-y-3 mb-6">
            {providers.google && <button type="button" disabled={!!busy} onClick={() => go('google')} className={btn}><GoogleIcon />{busy === 'google' ? TXT.working : TXT.withGoogle}</button>}
            <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-gray-400"><span className="flex-1 h-px bg-gray-200" />{TXT.orEmail}<span className="flex-1 h-px bg-gray-200" /></div>
        </div>
    );
};

const UserIcon = ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
);

// Pop-up window with "Log in" and "Sign up" tabs (+ "forgot password"); shows the account (settings, Log out) once logged in.
// js/acceso.jsx reuses it as the access pop-up: `locked` hides the close button and ignores Escape and clicks outside,
// `notice` adds a line above the form and `footer` goes under it.
const AuthModal = ({ mode, setMode, user, onUser, onClose, locked = false, notice = null, footer = null }) => {
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const [sent, setSent] = useState(null);    // { kind: 'confirm' | 'reset', email }
    const dialogRef = useRef(null);

    useEffect(() => {
        const opener = document.activeElement;
        const onKey = (e) => {
            if (e.key === 'Escape' && !locked) onClose();
            if (e.key !== 'Tab' || !dialogRef.current) return;
            // Keep keyboard focus inside the pop-up
            const items = dialogRef.current.querySelectorAll('button, input, a[href]');
            const first = items[0], last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        };
        document.addEventListener('keydown', onKey);
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        auth.client().catch(() => {});   // start loading supabase-js while the visitor types
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = overflow;
            if (opener && opener.focus) opener.focus();
        };
    }, []);

    useEffect(() => { setError(''); setSent(null); }, [mode]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        const data = {
            name: (form.get('name') || '').trim().slice(0, 80),
            email: (form.get('email') || '').trim().toLowerCase(),
            password: form.get('password') || '',
        };
        setBusy(true);
        setError('');
        try {
            if (mode === 'reset') {
                await auth.resetPassword(data.email);
                setSent({ kind: 'reset', email: data.email });
            } else {
                const result = mode === 'signup' ? await auth.signup(data) : await auth.login(data);
                if (result.pending) setSent({ kind: 'confirm', email: result.pending });
                else { onUser(result.user); if (!locked) onClose(); }
            }
        } catch (err) {
            setError(err.message);
        }
        setBusy(false);
    };

    const inputClass = "w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-white text-gray-900 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all";
    const tabClass = (on) => `flex-1 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-colors ${on ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-blue-600'}`;
    const primary = "w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-full uppercase tracking-widest text-xs transition-all disabled:opacity-60";
    const title = mode === 'signup' ? TXT.signup : mode === 'reset' ? TXT.resetTitle : TXT.login;

    return (
        // Phones (css/site.css .auth-*): 15 % smaller, always fits the screen with the page visible around it; the body scrolls, the close button does not.
        <div className="auth-overlay fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0a192f]/60 backdrop-blur-sm animate-fade-in" onMouseDown={(e) => !locked && e.target === e.currentTarget && onClose()}>
            <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="auth-title" className="auth-dialog relative w-full max-w-md flex flex-col bg-white border border-gray-200 rounded-[2rem] shadow-2xl overflow-hidden">
                {!locked && (
                    <button type="button" onClick={onClose} aria-label={TXT.close} className="auth-close absolute top-5 right-5 z-10 p-2 rounded-xl bg-white text-gray-500 hover:text-blue-600 transition-colors">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                    </button>
                )}

                <div className="auth-body min-h-0 overflow-y-auto overscroll-contain p-8">
                {user ? (
                    <div className="text-center pt-2">
                        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-black">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <h2 id="auth-title" className="text-2xl font-black text-gray-900 tracking-tight mb-2">{TXT.account}</h2>
                        <p className="text-sm text-gray-500 font-medium mb-1">{TXT.loggedInAs}</p>
                        <p className="text-gray-900 font-bold mb-8 break-all">{user.name} · {user.email}</p>
                        <a href={ACCOUNT_PATH} className={`block mb-3 ${primary}`}>{TXT.settings}</a>
                        <button type="button" autoFocus onClick={async () => { await auth.logout(); onUser(null); onClose(); }} className="w-full py-4 rounded-full border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-500 font-black uppercase tracking-widest text-xs transition-colors">
                            {TXT.logout}
                        </button>
                    </div>
                ) : sent ? (
                    <div className="text-center pt-2" role="status">
                        <h2 id="auth-title" className="text-2xl font-black text-gray-900 tracking-tight mb-4">{sent.kind === 'reset' ? TXT.resetTitle : TXT.checkEmailTitle}</h2>
                        {sent.kind === 'reset' ? (
                            <p className="text-sm text-gray-600 font-medium mb-8">{TXT.resetSent}</p>
                        ) : (
                            <>
                                <p className="text-sm text-gray-600 font-medium mb-1">{TXT.checkEmail}</p>
                                <p className="text-gray-900 font-bold mb-4 break-all">{sent.email}</p>
                                <p className="text-xs text-gray-500 font-medium mb-8">{TXT.checkEmailHint}</p>
                            </>
                        )}
                        <button type="button" autoFocus onClick={() => { setSent(null); setError(''); setMode('login'); }} className={primary}>{TXT.back}</button>
                        {footer}
                    </div>
                ) : (
                    <>
                        <h2 id="auth-title" className="text-2xl font-black text-gray-900 tracking-tight mb-2 pr-10">{title}</h2>
                        <p className="text-sm text-gray-500 font-medium mb-6">{mode === 'reset' ? TXT.resetIntro : (notice || (mode === 'signup' ? TXT.signupIntro : TXT.loginIntro))}</p>

                        {mode !== 'reset' && (
                            <div className="flex gap-1 p-1 mb-6 rounded-full border border-gray-200" role="tablist">
                                <button type="button" role="tab" aria-selected={mode === 'login'} onClick={() => setMode('login')} className={tabClass(mode === 'login')}>{TXT.login}</button>
                                <button type="button" role="tab" aria-selected={mode === 'signup'} onClick={() => setMode('signup')} className={tabClass(mode === 'signup')}>{TXT.signup}</button>
                            </div>
                        )}

                        {mode !== 'reset' && <SocialButtons onError={setError} />}

                        <form key={mode} onSubmit={handleSubmit} className="space-y-4">
                            {mode === 'signup' && (
                                <div>
                                    <label htmlFor="auth-name" className="block text-sm font-bold text-gray-700 mb-2">{TXT.name}</label>
                                    <input id="auth-name" name="name" type="text" required maxLength={80} autoComplete="name" autoFocus className={inputClass} />
                                </div>
                            )}
                            <div>
                                <label htmlFor="auth-email" className="block text-sm font-bold text-gray-700 mb-2">{TXT.email}</label>
                                <input id="auth-email" name="email" type="email" required autoComplete="email" autoFocus={mode !== 'signup'} className={inputClass} />
                            </div>
                            {mode !== 'reset' && (
                                <div>
                                    <label htmlFor="auth-password" className="block text-sm font-bold text-gray-700 mb-2">{TXT.password}</label>
                                    <input id="auth-password" name="password" type="password" required minLength={mode === 'signup' ? 12 : undefined}
                                        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} className={inputClass} />
                                    {mode === 'signup' && <p className="mt-2 text-xs text-gray-500 font-medium">{TXT.passwordHint}</p>}
                                    {mode === 'login' && (
                                        <button type="button" onClick={() => setMode('reset')} className="mt-2 text-xs font-bold text-blue-600 hover:underline">{TXT.forgot}</button>
                                    )}
                                </div>
                            )}

                            {error && <p role="alert" className="text-sm font-bold text-red-600">{error}</p>}

                            <button type="submit" disabled={busy} className={primary}>
                                {busy ? TXT.working : (mode === 'signup' ? TXT.signup : mode === 'reset' ? TXT.resetSend : TXT.login)}
                            </button>
                            {mode === 'signup' && (
                                <p className="text-xs text-gray-500 font-medium text-center">{TXT.privacyNote} <a href="/pages/terminos/" className="font-bold text-blue-600 hover:underline">{TXT.terms}</a>.</p>
                            )}
                        </form>

                        <p className="mt-6 text-center text-sm text-gray-500 font-medium">
                            {mode === 'reset' ? (
                                <button type="button" onClick={() => setMode('login')} className="font-bold text-blue-600 hover:underline">{TXT.back}</button>
                            ) : (
                                <>
                                    {mode === 'signup' ? TXT.haveAccount : TXT.noAccount}{' '}
                                    <button type="button" onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')} className="font-bold text-blue-600 hover:underline">
                                        {mode === 'signup' ? TXT.login : TXT.signup}
                                    </button>
                                </>
                            )}
                        </p>
                        {footer}
                    </>
                )}
                </div>
            </div>
        </div>
    );
};

// --- COOKIE CONSENT ---
// Pop-up on the first visit to any page. The choice is stored in localStorage 'lm-cookies' ("all" or "necessary")
// and in window.LM_COOKIES. Load any analytics/marketing script only when hasCookieConsent() is true.
const COOKIE_KEY = 'lm-cookies';
const readCookieChoice = () => { try { return JSON.parse(localStorage.getItem(COOKIE_KEY)); } catch (e) { return null; } };
window.LM_COOKIES = (readCookieChoice() || {}).choice || null;
const hasCookieConsent = () => window.LM_COOKIES === 'all';

const CookieConsent = () => {
    const [open, setOpen] = useState(!window.LM_COOKIES);
    if (!open) return null;

    const choose = (choice) => {
        window.LM_COOKIES = choice;
        try { localStorage.setItem(COOKIE_KEY, JSON.stringify({ choice, date: new Date().toISOString() })); } catch (e) {}
        window.dispatchEvent(new CustomEvent('lm-cookies', { detail: choice }));
        setOpen(false);
    };

    return (
        <div role="dialog" aria-modal="false" aria-labelledby="cookies-title" aria-describedby="cookies-text"
            className="fixed z-[110] left-4 right-4 bottom-4 sm:left-6 sm:right-auto sm:bottom-6 sm:max-w-md bg-white border border-gray-200 rounded-[2rem] shadow-2xl p-6 animate-fade-in">
            <h2 id="cookies-title" className="text-lg font-black text-gray-900 tracking-tight mb-2">{TXT.cookiesTitle}</h2>
            <p id="cookies-text" className="text-sm text-gray-500 font-medium leading-relaxed mb-5">
                {TXT.cookiesText}{' '}
                <a href="/politica-de-cookies.html" className="font-bold text-blue-600 hover:underline">{TXT.cookiesMore}</a>
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
                <button type="button" onClick={() => choose('necessary')} className="flex-1 py-3 rounded-full border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-500 font-black uppercase tracking-widest text-[11px] transition-colors">
                    {TXT.cookiesReject}
                </button>
                <button type="button" onClick={() => choose('all')} className="flex-1 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-[11px] transition-all">
                    {TXT.cookiesAccept}
                </button>
            </div>
        </div>
    );
};

// Decorative particles rising behind the content: [left %, size px, duration s, delay s]
const PARTICLES = [
    [6, 2, 18, 0], [14, 3, 24, 6], [23, 2, 20, 12], [31, 2, 26, 3], [42, 3, 22, 9],
    [51, 2, 19, 15], [60, 2, 25, 4], [68, 3, 21, 11], [77, 2, 23, 7], [86, 2, 27, 1], [94, 3, 20, 13],
];

const Particles = () => (
    <div className="particles" aria-hidden="true">
        {PARTICLES.map(([left, size, duration, delay]) => (
            <span
                key={left}
                className="particle"
                style={{ left: `${left}%`, width: size, height: size, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
            />
        ))}
    </div>
);

// --- LAYOUT: top banner, header, mobile menu, footer ---
// --- TOP BANNER: laws the site must comply with, per flag ---
// Only legal requirements for software development and online sales in each country (no voluntary labels or certifications).
// Keep in sync with the clauses in /pages/terminos/ and /politica-de-cookies.html.
const LEGAL_BANNER = {
    MX: {
        label: 'Marco legal · México',
        laws: [
            ['LFPC', 'Ley Federal de Protección al Consumidor (art. 76 bis: comercio electrónico)'],
            ['LFPDPPP', 'Ley Federal de Protección de Datos Personales en Posesión de los Particulares'],
            ['CCOM', 'Código de Comercio: comercio electrónico, mensajes de datos y firma electrónica'],
            ['NOM-151', 'NOM-151-SCFI-2016: conservación de mensajes de datos (Código de Comercio, art. 49)'],
            ['CFDI 4.0', 'Comprobante Fiscal Digital por Internet (Código Fiscal de la Federación, art. 29)'],
        ],
    },
    ES: {
        label: 'Marco legal · España',
        laws: [
            ['RGPD', 'Reglamento (UE) 2016/679 General de Protección de Datos'],
            ['LOPDGDD', 'Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales'],
            ['LSSI-CE', 'Ley 34/2002 de servicios de la sociedad de la información y de comercio electrónico'],
            ['TRLGDCU', 'Real Decreto Legislativo 1/2007: Ley General para la Defensa de los Consumidores y Usuarios'],
        ],
    },
};

// --- ACCOUNTS (Supabase Auth): local development only ---
// Login / REGISTRO buttons and the access pop-ups (js/acceso.jsx) are off on lameyer.net. They switch on only on this
// machine: on localhost the page loads /js/cuentas.local.js, which is git-ignored (never committed, never deployed)
// and sets window.LM_CUENTAS = true. lameyer.net never requests the file. /cuenta/ still serves logins that already exist.
const CUENTAS_LOCAL_URL = '/js/cuentas.local.js';
const cuentasListo = ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? new Promise(resolve => {
        const el = document.createElement('script');
        el.src = CUENTAS_LOCAL_URL;
        el.onload = el.onerror = () => resolve(window.LM_CUENTAS === true);
        document.head.appendChild(el);
    })
    : Promise.resolve(false);
const useCuentasActivas = () => {
    const [on, setOn] = useState(window.LM_CUENTAS === true);
    useEffect(() => { let alive = true; cuentasListo.then(v => alive && setOn(v)); return () => { alive = false; }; }, []);
    return on;
};

const Layout = ({ children }) => {
    const legal = LEGAL_BANNER[useLocale().country] || LEGAL_BANNER.ES;   // top banner follows the flag
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [user, setUser] = useState(auth.current);
    // Confirm the stored session with the Auth server and follow logins/logouts (also from other tabs).
    useEffect(() => {
        if (!auth.needed()) return;
        let stop = null, alive = true;
        auth.verify().then(u => alive && setUser(u)).catch(() => {});
        auth.onChange(u => alive && setUser(u)).then(fn => { stop = fn; }).catch(() => {});
        return () => { alive = false; if (stop) stop(); };
    }, []);
    const [authMode, setAuthMode] = useState(null);   // null (closed), 'login' or 'signup'
    // Access pop-up for this page (js/acceso.jsx); pages that do not load acceso.jsx have none.
    const cuentas = useCuentasActivas();   // false on lameyer.net: no login, no REGISTRO, no access pop-ups
    const access = cuentas && typeof accessRuleFor === 'function' ? accessRuleFor(window.location.pathname) : null;

    const openAuth = (mode = 'login') => {
        setAuthMode(mode);
        if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    };

    const toggleMenu = () => setIsMobileMenuOpen(prev => !prev);

    // "REGISTRO" (desktop and mobile menu) opens the account pop-up on the "Crear cuenta" tab. openAuth closes the mobile menu.
    const handleRegisterClick = () => openAuth('signup');

    return (
        <div className="relative min-h-screen">
            {/* Background Circuit Pattern */}
            <div className="circuit-bg"></div>
            <Particles />

            <header>
            {/* Top Banner */}
            <div className="fixed top-0 w-full h-10 bg-[#0a192f] border-b border-white/5 z-[60] flex items-center justify-between px-8 overflow-hidden">
                <a href="/pages/terminos/" className="text-[9px] md:text-[10px] font-bold text-blue-400 hover:text-blue-300 uppercase tracking-[0.2em] whitespace-nowrap flex items-center gap-2 mr-4">
                    {legal.label}
                </a>
                <ul className="flex items-center space-x-4 md:space-x-8 opacity-60 hover:opacity-100 transition-all duration-500 overflow-x-auto no-scrollbar" aria-label={legal.label}>
                    {legal.laws.map(([abbr, name]) => (
                        <li key={abbr} className="flex items-center space-x-1 flex-shrink-0">
                            <div className="w-1 h-3 bg-blue-500" aria-hidden="true"></div>
                            <abbr title={name} className="no-underline text-[9px] font-bold text-white tracking-widest uppercase">{abbr}</abbr>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Navigation */}
            <nav aria-label="Principal" className={`fixed left-0 w-full z-[70] px-6 md:px-8 py-4 flex justify-between items-center glass shadow-sm transition-all top-[40px] ${isMobileMenuOpen ? 'menu-open' : ''}`}>
                <a href="/" className="block z-50">
                    <img src="https://raw.githubusercontent.com/cypher-the-meyer/themeyer.eu/main/themeyerlogo" alt="Lameyer" width="500" height="500" className="h-10 md:h-12 w-auto object-contain" />
                </a>

                {/* Desktop Links */}
                <ul className="hidden md:flex space-x-8 text-sm font-semibold tracking-widest uppercase">
                    {NAV_LINKS.map(link => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                aria-current={isActive(link) ? 'page' : undefined}
                                className={`transition-colors hover:text-blue-600 ${isActive(link) ? 'text-blue-600' : 'opacity-60 hover:opacity-100'}`}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center space-x-3 md:space-x-4">
                    <LanguageSwitcher />
                    {cuentas && <>
                    <button
                        onClick={() => openAuth()}
                        aria-label={user ? `${TXT.account}: ${user.name}` : TXT.login}
                        className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-700 hover:text-blue-600 hover:border-blue-500 transition-colors"
                    >
                        <UserIcon />
                        <span className="hidden xl:inline max-w-[8rem] truncate">{user ? user.name.split(' ')[0] : TXT.login.toUpperCase()}</span>
                    </button>
                    <button
                        onClick={handleRegisterClick}
                        className="hidden sm:block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-md"
                    >
                        REGISTRO
                    </button>
                    </>}

                    {/* Mobile Hamburger Button: its three lines morph into an X while the menu is open */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden p-3 focus:outline-none"
                        aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <span className="hamburger" aria-hidden="true"><span></span><span></span><span></span></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu: off-canvas panel sliding in from the right, under the header so the X stays visible */}
            <div id="mobile-menu" className={`mobile-menu fixed inset-0 pt-36 pb-12 bg-white/95 backdrop-blur-xl z-[65] md:hidden flex flex-col items-center justify-center space-y-8 overflow-y-auto no-scrollbar ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'}`}>

                <ul className="flex flex-col items-center space-y-8">
                    {NAV_LINKS.map(link => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                aria-current={isActive(link) ? 'page' : undefined}
                                className={`text-3xl font-black tracking-tight hover:text-blue-600 transition-colors ${isActive(link) ? 'text-blue-600' : 'text-gray-900'}`}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
                {cuentas && <>
                <button
                    onClick={handleRegisterClick}
                    className="bg-blue-600 text-white px-10 py-4 rounded-full text-lg font-bold shadow-xl mt-4"
                >
                    REGISTRO
                </button>
                <button
                    onClick={() => openAuth()}
                    className="flex items-center gap-2 px-8 py-3 rounded-full border border-gray-200 text-lg font-bold text-gray-700 hover:text-blue-600 transition-colors"
                >
                    <UserIcon className="w-5 h-5" />
                    {user ? user.name.split(' ')[0] : `${TXT.login} / ${TXT.signup}`}
                </button>
                </>}
                <LanguageSwitcher withLabels />
            </div>
            </header>

            <main className="relative z-[2] pt-32 px-4 md:px-8">
                {access ? <AccessGate rule={access} user={user} onUser={setUser}>{children}</AccessGate> : children}
            </main>

            <footer className="py-12 border-t border-gray-200 text-center text-gray-400 text-sm font-semibold tracking-widest bg-white relative z-20">
                &copy; 2026 LAMEYER.NET. TODOS LOS DERECHOS RESERVADOS.
                <a href="/pages/terminos/" className="block mt-3 text-xs hover:text-blue-600 transition-colors">TÉRMINOS Y CONDICIONES</a>
                <a href="/politica-de-cookies.html" className="block mt-2 text-xs hover:text-blue-600 transition-colors">POLÍTICA DE COOKIES</a>
            </footer>

            {authMode && <AuthModal mode={authMode} setMode={setAuthMode} user={user} onUser={setUser} onClose={() => setAuthMode(null)} />}
            <CookieConsent />
        </div>
    );
};

// --- FORMS BY EMAIL ---
// Every form on the site opens the visitor's email app with a message to CONTACT_EMAIL that lists all the answers,
// ready to send: the visitor only presses Send. mailBody() adds the page and the date so each email is self-explanatory.
const PaperPlaneIcon = ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 2 11 13" />
        <path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </svg>
);
const mailBody = (intro, rows) => [
    intro,
    '',
    ...rows.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '').map(([k, v]) => `${k}: ${String(v).trim()}`),
    '',
    '—',
    `Página: ${window.location.href.split('#')[0]}`,
    `Fecha: ${new Date().toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' })}`,
].join('\n');
const mailtoHref = (subject, body) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const openMail = (href) => { window.location.href = href; };

// "Enviar correo" button with the white paper plane, shared by every form.
const SendMailButton = ({ className = '', children = 'Enviar correo', ...props }) => (
    <button type="submit" {...props} className={`inline-flex items-center justify-center gap-3 text-white font-black transition-all ${className}`}>
        <PaperPlaneIcon />
        {children}
    </button>
);

// --- CONTACT FORM: email to CONTACT_EMAIL (copy kept in Google Sheets via Apps Script), with a honeypot against bots ---
const ContactForm = () => {
    const [status, setStatus] = useState({ loading: false, submitted: false, error: false, href: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        // Bots fill the hidden field; pretend success and send nothing
        if (formData.get('telefono_secundario')) {
            setStatus({ loading: false, submitted: true, error: false });
            return;
        }

        const val = (name) => formData.get(name);
        const subject = `Solicitud de información · ${val('NOMBRE')}${val('ORGANIZACIÓN') ? ` (${val('ORGANIZACIÓN')})` : ''}`;
        const body = mailBody('Hola Lameyer, quiero información sobre sus servicios. Estos son mis datos:', [
            ['Nombre', val('NOMBRE')],
            ['Organización', val('ORGANIZACIÓN')],
            ['Teléfono', val('TELÉFONO')],
            ['Email', val('EMAIL')],
            ['Tecnología de interés', val('TECNOLOGÍA')],
        ]);
        const href = mailtoHref(subject, body);

        // Copy in the Google Sheet (best effort: the email is what counts).
        fetch(FORM_ENDPOINT, { method: 'POST', body: new URLSearchParams(formData), mode: 'no-cors', keepalive: true }).catch(() => {});
        openMail(href);
        setStatus({ loading: false, submitted: true, error: false, href });
        e.target.reset();
    };

    if (status.submitted) {
        return (
            <div className="p-12 text-center bg-white/80 rounded-3xl max-w-2xl mx-auto border border-green-100 animate-fade-in">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">TU CORREO ESTÁ LISTO</h3>
                <p className="text-gray-500 font-medium">Abrimos tu aplicación de correo con un mensaje para {CONTACT_EMAIL} con todos tus datos. Solo pulsa «Enviar».</p>
                <p className="text-gray-400 text-sm font-medium mt-3">¿No se abrió? <a href={status.href} className="text-blue-600 font-bold hover:underline">Abrir el correo de nuevo</a> o escríbenos a <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-600 font-bold hover:underline">{CONTACT_EMAIL}</a>.</p>
                <button onClick={() => setStatus({ ...status, submitted: false })} className="mt-8 text-blue-600 font-bold hover:underline">Enviar otro mensaje</button>
            </div>
        );
    }

    // Field names must stay exactly as they are: the Google Sheet columns use them.
    const FIELDS = [
        { label: 'NOMBRE', name: 'NOMBRE', type: 'text', placeholder: 'Nombre completo' },
        { label: 'ORGANIZACIÓN', name: 'ORGANIZACIÓN', type: 'text', placeholder: 'Nombre de su empresa' },
        { label: 'TELÉFONO', name: 'TELÉFONO', type: 'tel', placeholder: '+52...' },
        { label: 'EMAIL', name: 'EMAIL', type: 'email', placeholder: 'correo@ejemplo.com' },
    ];
    const TECHNOLOGIES = [
        'ENTRETENIMIENTO INTERACTIVO',
        'CRM Y GESTIÓN DE DATOS',
        'CIBERSEGURIDAD',
        'Desarrollo con React',
        'Integraciones de API en la nube',
        'Bases de datos SQL',
        'Consultoría tecnológica de sistemas',
    ];
    const inputClass = "w-full px-5 py-4 rounded-2xl border border-gray-200 bg-white text-gray-900 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all";

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 text-left">
            {/* Honeypot: hidden from people, visible to bots */}
            <div className="absolute left-[-9999px] top-[-9999px]" aria-hidden="true">
                <input type="text" name="telefono_secundario" tabIndex="-1" autoComplete="off" />
            </div>

            {FIELDS.map(f => (
                <div key={f.name}>
                    <label htmlFor={`field-${f.type}-${f.name.length}`} className="block text-sm font-bold text-gray-700 mb-2">{f.label} *</label>
                    <input id={`field-${f.type}-${f.name.length}`} type={f.type} name={f.name} placeholder={f.placeholder} required className={inputClass} />
                </div>
            ))}

            <div className="md:col-span-2">
                <label htmlFor="field-tecnologia" className="block text-sm font-bold text-gray-700 mb-2">TECNOLOGÍA *</label>
                <select id="field-tecnologia" name="TECNOLOGÍA" required defaultValue="" className={inputClass + ' appearance-none cursor-pointer'}>
                    <option value="" disabled>Seleccione una opción...</option>
                    {TECHNOLOGIES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
            </div>

            {status.error && (
                <p className="md:col-span-2 text-sm font-bold text-red-600">No se pudo enviar. Inténtelo de nuevo o escríbanos a {CONTACT_EMAIL}.</p>
            )}

            <div className="md:col-span-2 mt-2">
                <SendMailButton className="w-full py-5 rounded-full shadow-xl bg-blue-600 hover:bg-blue-700 hover:scale-[1.01] uppercase tracking-widest text-sm" />
                <p className="mt-3 text-center text-xs text-gray-400 font-medium">Se abrirá tu correo con un mensaje para {CONTACT_EMAIL} con todos tus datos, listo para enviar.</p>
            </div>
        </form>
    );
};

// Section with id="form-section": the contact form (linked as /#form-section). REGISTRO in the menu opens the sign-up pop-up instead.
const ContactSection = ({ title = 'Hablemos de su proyecto', text = 'Complete el formulario y nuestro equipo de expertos se pondrá en contacto con usted.' }) => (
    <section id="form-section" className="scroll-mt-32 py-32 px-2 md:px-8 relative z-20">
        <div className="max-w-4xl mx-auto glass p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter text-center mb-4">{title}</h2>
            <p className="text-gray-500 font-medium text-center mb-10 max-w-xl mx-auto">{text}</p>
            <ContactForm />
        </div>
    </section>
);

// --- SHARED BUILDING BLOCKS ---

// Hero at the top of each inner page
const PageHero = ({ eyebrow, title, accent, intro }) => (
    <section className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 text-center relative z-10">
        <div className="animate-fade-in">
            <div className="inline-block mb-8 px-5 py-1.5 border border-blue-200 text-blue-600 text-[10px] font-bold rounded-full tracking-[0.5em] uppercase bg-blue-50/50">
                {eyebrow}
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-gray-900 tracking-tighter mb-8 leading-[0.9]">
                {title}<br/><span className="text-blue-600">{accent}</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-500 max-w-3xl mx-auto font-medium">
                {intro}
            </p>
        </div>
    </section>
);

const SectionTitle = ({ kicker, children, dark }) => (
    <div className="mb-16 text-center">
        {kicker && (
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-500 mb-4">{kicker}</p>
        )}
        <h2 className={`text-4xl md:text-6xl font-black tracking-tighter ${dark ? 'text-white' : 'text-gray-900'}`}>
            {children}
        </h2>
    </div>
);

// Call to action at the bottom of pages without a form
const RegisterCTA = ({ title = '¿Listo para construir?', text = 'Cuéntenos su proyecto y le responderemos a la brevedad.' }) => (
    <section className="py-24 px-4 relative z-20">
        <div className="max-w-5xl mx-auto rounded-[3rem] bg-slate-900 p-12 md:p-20 text-center shadow-2xl">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">{title}</h2>
            <p className="text-slate-400 text-lg font-medium mb-10 max-w-xl mx-auto">{text}</p>
            <a
                href="/#form-section"
                className="inline-block px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-full shadow-2xl hover:scale-105 transition-all uppercase tracking-widest text-xs"
            >
                Registro
            </a>
        </div>
    </section>
);

// --- TECH STACK (home page and /pages/stack/) ---
const TECH_STACK = [
    { name: 'JavaScript', slug: 'javascript', category: 'frontend' },
    { name: 'React', slug: 'react', category: 'frontend' },
    { name: 'Tailwind', slug: 'tailwindcss', category: 'frontend' },
    { name: 'HTML5', slug: 'html5', category: 'frontend' },
    { name: 'CSS3', slug: 'css', category: 'frontend' },
    { name: 'Python', slug: 'python', category: 'backend' },
    { name: 'Django', slug: 'django', category: 'backend' },
    { name: 'Java', slug: 'openjdk', category: 'backend' },
    { name: 'Docker', slug: 'docker', category: 'cloud' },
    { name: 'AWS', slug: null, short: 'AWS', category: 'cloud' },   // Simple Icons no longer ships an AWS logo -> text badge
    { name: 'Google Cloud', slug: 'googlecloud', category: 'cloud' },
    { name: 'Vercel', slug: 'vercel', category: 'cloud' },
    { name: 'Gemini', slug: 'googlegemini', category: 'ai' },
    { name: 'Claude Code', slug: 'claude', category: 'ai' },
    { name: 'Figma', slug: 'figma', category: 'design' },
];

// Grey icon by default, white on hover. If an icon fails to load (or has no slug),
// a text badge is shown instead of a broken image.
const TechIcon = ({ tech }) => {
    const [failed, setFailed] = useState(!tech.slug);

    if (failed) {
        return (
            <div className="w-14 h-14 rounded-2xl border border-slate-600 flex items-center justify-center text-sm font-black tracking-tight text-slate-400 group-hover:text-white group-hover:border-blue-500/60 transition-colors duration-500">
                {tech.short || tech.name.slice(0, 3)}
            </div>
        );
    }

    return (
        <div className="relative w-14 h-14">
            {/* Grey baseline icon */}
            <img
                src={`https://cdn.simpleicons.org/${tech.slug}/94a3b8`}
                alt=""
                onError={() => setFailed(true)}
                className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500 group-hover:opacity-0"
            />
            {/* Highlighted icon (appears on hover) */}
            <img
                src={`https://cdn.simpleicons.org/${tech.slug}/ffffff`}
                alt={`Logo de ${tech.name}`}
                className="absolute inset-0 w-full h-full object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
        </div>
    );
};

const TechTile = ({ tech }) => (
    <div className="group p-8 bg-slate-800/50 border border-slate-700 rounded-3xl hover:bg-slate-800 hover:border-blue-500/50 transition-all duration-300 flex flex-col items-center justify-center gap-4">
        <TechIcon tech={tech} />
        <span className="text-slate-400 text-xs font-bold uppercase tracking-widest group-hover:text-white transition-colors">
            {tech.name}
        </span>
    </div>
);

// Catches a crash in one page's content (e.g. a CDN library that failed to load) so React
// doesn't unmount everything and leave a blank white page; header and footer stay visible.
class PageErrorBoundary extends React.Component {
    constructor(props) { super(props); this.state = { failed: false }; }
    static getDerivedStateFromError() { return { failed: true }; }
    componentDidCatch(error) { console.error('[lameyer] Error al renderizar la página:', error); }
    render() {
        if (!this.state.failed) return this.props.children;
        return (
            <section className="min-h-[60vh] flex items-center justify-center px-6 text-center">
                <div>
                    <h1 className="text-2xl font-extrabold text-[#0a192f] mb-3">La página no pudo cargarse</h1>
                    <p className="text-slate-500 mb-6">Recarga la página. Si el problema continúa, escríbenos a contacto@lameyer.net.</p>
                    <button type="button" onClick={() => location.reload()} className="px-6 py-3 rounded-full bg-blue-600 text-white font-bold">Recargar</button>
                </div>
            </section>
        );
    }
}

const renderPage = (Page) => {
    ReactDOM.createRoot(document.getElementById('root')).render(
        <Layout>
            <PageErrorBoundary>
                <Page />
            </PageErrorBoundary>
        </Layout>
    );
};
