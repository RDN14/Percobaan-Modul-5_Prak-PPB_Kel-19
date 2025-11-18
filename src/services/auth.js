const STORAGE_KEY = "app_token_v1";
const TOKEN_TTL_MS = 1000 * 60 * 60 * 4; // 4 jam

function encodeToken(payload) {
  return btoa(JSON.stringify(payload));
}
function decodeToken(token) {
  try {
    return JSON.parse(atob(token));
  } catch (e) {
    return null;
  }
}

export function loginMock(email, password) {
  // Untuk demo: terima semua kredensial yang tidak kosong.
  if (!email || !password) {
    return Promise.reject(new Error("Email dan password diperlukan"));
  }
  const now = Date.now();
  const payload = {
    sub: email,
    name: email.split("@")[0] || email,
    iat: now,
    exp: now + TOKEN_TTL_MS,
  };
  const token = encodeToken(payload);
  localStorage.setItem(STORAGE_KEY, token);
  return Promise.resolve(token);
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getToken() {
  return localStorage.getItem(STORAGE_KEY);
}

export function getUser() {
  const token = getToken();
  if (!token) return null;
  const payload = decodeToken(token);
  if (!payload) return null;
  if (payload.exp && Date.now() > payload.exp) {
    // expired
    logout();
    return null;
  }
  return payload;
}

export function isAuthenticated() {
  return !!getUser();
}

// Wrapper fetch untuk API yang butuh token.
// Jika tidak ada token, reject.
export function authFetch(input, init = {}) {
  const token = getToken();
  if (!token) {
    return Promise.reject(new Error("Tidak terautentikasi"));
  }
  const headers = new Headers(init.headers || {});
  headers.set("Authorization", `Bearer ${token}`);
  return fetch(input, { ...init, headers });
}