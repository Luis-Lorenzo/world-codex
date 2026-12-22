/**
 * Sincronización directa con GitHub (Modo DM) para World Codex.
 * Guarda los cambios del editor directamente en `public/content-overrides.json`
 * del repositorio Luis-Lorenzo/world-codex usando la API REST de GitHub.
 */

export const GH_OWNER = 'Luis-Lorenzo';
export const GH_REPO = 'world-codex';
export const GH_BRANCH = 'main';
export const GH_OVERRIDES_PATH = 'public/content-overrides.json';

const GH_TOKEN_KEY = 'world-codex-gh-pat';
const GH_USER_KEY = 'world-codex-gh-user';
const DM_CHANGE_EVENT = 'world-codex:dm-change';

let publishedOverridesCache = null;
let publishedOverridesPromise = null;

function notifyDmChange() {
  try {
    window.dispatchEvent(new CustomEvent(DM_CHANGE_EVENT));
  } catch {
    // ignore
  }
}

export function onDmStateChange(callback) {
  window.addEventListener(DM_CHANGE_EVENT, callback);
  return () => window.removeEventListener(DM_CHANGE_EVENT, callback);
}

export function getGitHubToken() {
  try {
    return localStorage.getItem(GH_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function getGitHubUser() {
  try {
    return localStorage.getItem(GH_USER_KEY) || '';
  } catch {
    return '';
  }
}

export function hasGitHubToken() {
  return Boolean(getGitHubToken());
}

export function saveGitHubSession(token, username = '') {
  try {
    localStorage.setItem(GH_TOKEN_KEY, token.trim());
    if (username) {
      localStorage.setItem(GH_USER_KEY, username);
    }
    notifyDmChange();
  } catch {
    // ignore
  }
}

export function clearGitHubSession() {
  try {
    localStorage.removeItem(GH_TOKEN_KEY);
    localStorage.removeItem(GH_USER_KEY);
    notifyDmChange();
  } catch {
    // ignore
  }
}

/**
 * Codifica una cadena UTF-8 a Base64 de forma segura (soporta tildes y emojis).
 */
function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Decodifica Base64 (con posibles saltos de línea de la API de GitHub) a UTF-8.
 */
function base64ToUtf8(b64) {
  const clean = (b64 || '').replace(/\s+/g, '');
  if (!clean) return '';
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Verifica que el Personal Access Token es válido y tiene permiso de escritura
 * sobre el repositorio Luis-Lorenzo/world-codex.
 */
export async function verifyGitHubToken(rawToken) {
  const token = (rawToken || '').trim();
  if (!token) {
    return { ok: false, error: 'Introduce un token de GitHub.' };
  }

  try {
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
    };

    const [repoRes, userRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${GH_OWNER}/${GH_REPO}`, { headers }),
      fetch('https://api.github.com/user', { headers }),
    ]);

    if (repoRes.status === 401) {
      return { ok: false, error: 'Token inválido o caducado.' };
    }
    if (repoRes.status === 404) {
      return {
        ok: false,
        error: `El token no tiene acceso al repositorio ${GH_OWNER}/${GH_REPO}.`,
      };
    }
    if (!repoRes.ok) {
      return { ok: false, error: `Error de GitHub (${repoRes.status}).` };
    }

    const repoData = await repoRes.json();
    const canPush = Boolean(repoData?.permissions?.push);
    if (!canPush) {
      return {
        ok: false,
        error:
          'El token no tiene permiso de escritura («Contents: Read and write») sobre el repositorio.',
      };
    }

    let login = GH_OWNER;
    if (userRes.ok) {
      const userData = await userRes.json();
      if (userData?.login) login = userData.login;
    }

    return { ok: true, login };
  } catch (err) {
    return {
      ok: false,
      error: `Error de red al conectar con GitHub: ${err?.message || 'desconocido'}`,
    };
  }
}

/**
 * Carga `public/content-overrides.json` desplegado junto a la web.
 * Se cachea en memoria para no repetir peticiones al navegar entre fichas.
 */
export async function loadPublishedOverrides(force = false) {
  if (!force && publishedOverridesCache !== null) {
    return publishedOverridesCache;
  }
  if (!force && publishedOverridesPromise) {
    return publishedOverridesPromise;
  }

  publishedOverridesPromise = (async () => {
    try {
      const res = await fetch(`./content-overrides.json?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        publishedOverridesCache = {};
        return publishedOverridesCache;
      }
      const data = await res.json();
      publishedOverridesCache =
        data && typeof data === 'object' && !Array.isArray(data) ? data : {};
      return publishedOverridesCache;
    } catch {
      publishedOverridesCache = {};
      return publishedOverridesCache;
    } finally {
      publishedOverridesPromise = null;
    }
  })();

  return publishedOverridesPromise;
}

export function getCachedPublishedOverride(categorySlug, storageSlug) {
  if (!publishedOverridesCache) return null;
  const key = `${categorySlug}/${storageSlug}`;
  return Object.prototype.hasOwnProperty.call(publishedOverridesCache, key)
    ? publishedOverridesCache[key]
    : null;
}

/**
 * Guarda (o elimina si `html === null`) una ficha en `public/content-overrides.json`
 * mediante un commit directo en GitHub.
 */
export async function commitOverrideToGitHub({
  categorySlug,
  storageSlug,
  html,
  entryTitle,
}) {
  const token = getGitHubToken();
  if (!token) {
    return { ok: false, error: 'Modo DM no conectado (falta token de GitHub).' };
  }

  const key = `${categorySlug}/${storageSlug}`;
  const url = `https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/${GH_OVERRIDES_PATH}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };

  try {
    // 1. Leer la versión actual en main para obtener el `sha` y fusionar cambios
    let currentSha = null;
    let overrides = {};

    const getRes = await fetch(`${url}?ref=${GH_BRANCH}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
      },
      cache: 'no-store',
    });

    if (getRes.ok) {
      const fileData = await getRes.json();
      currentSha = fileData.sha || null;
      const decoded = base64ToUtf8(fileData.content || '');
      if (decoded.trim()) {
        try {
          const parsed = JSON.parse(decoded);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            overrides = parsed;
          }
        } catch {
          overrides = {};
        }
      }
    } else if (getRes.status === 401) {
      return { ok: false, error: 'Token de GitHub inválido o caducado. Revisa el Modo DM.' };
    } else if (getRes.status === 403) {
      return {
        ok: false,
        error: 'Sin permisos de escritura en GitHub (revisa Contents: Read and write).',
      };
    } else if (getRes.status !== 404) {
      return { ok: false, error: `No se pudo leer el archivo en GitHub (${getRes.status}).` };
    }

    // 2. Actualizar o eliminar la clave de la ficha
    if (html === null) {
      delete overrides[key];
    } else {
      overrides[key] = html;
    }

    const nextJson = `${JSON.stringify(overrides, null, 2)}\n`;
    const commitMessage =
      html === null
        ? `Restaura ficha original: ${entryTitle || key}`
        : `Actualiza ficha: ${entryTitle || key}`;

    // 3. Hacer commit mediante PUT
    const putBody = {
      message: commitMessage,
      content: utf8ToBase64(nextJson),
      branch: GH_BRANCH,
      ...(currentSha ? { sha: currentSha } : {}),
    };

    const putRes = await fetch(url, {
      method: 'PUT',
      headers,
      body: JSON.stringify(putBody),
    });

    if (!putRes.ok) {
      let detail = `Error ${putRes.status}`;
      try {
        const errJson = await putRes.json();
        if (errJson?.message) detail = errJson.message;
      } catch {
        // ignore
      }
      return { ok: false, error: `Error al guardar en GitHub: ${detail}` };
    }

    const putData = await putRes.json();

    // 4. Actualizar caché en memoria al instante
    publishedOverridesCache = { ...overrides };

    return {
      ok: true,
      commitSha: putData?.commit?.sha || '',
      commitUrl: putData?.commit?.html_url || '',
    };
  } catch (err) {
    return {
      ok: false,
      error: `Error de red al guardar en GitHub: ${err?.message || 'desconocido'}`,
    };
  }
}
