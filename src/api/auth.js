// src/api/auth.js
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost/ReactLogin";
const USE_JWT = import.meta.env.VITE_USE_JWT === "true";

// Token helpers (only used in JWT/production mode)
export const tokenStorage = {
  get: ()        => localStorage.getItem("auth_token"),
  set: (token)   => localStorage.setItem("auth_token", token),
  remove: ()     => localStorage.removeItem("auth_token"),
};

async function request(endpoint, options = {}) {
  const headers = { "Content-Type": "application/json" };

  // JWT mode → send token in header
  // Session mode → send cookie automatically
  if (USE_JWT) {
    const token = tokenStorage.get();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
      // credentials only needed for session/cookie mode
      credentials: USE_JWT ? "omit" : "include",
    });
  } catch {
    return { ok: false, message: "Cannot reach server. Is XAMPP running?" };
  }

  let data;
  try {
    data = await res.json();
  } catch {
    return { ok: false, message: "Invalid response from server." };
  }

  return { ok: res.ok, status: res.status, ...data };
}

export const authApi = {
  me: () => request("/me.php"),

  login: async (username, pwd) => {
    const res = await request("/login.php", {
      method: "POST",
      body: JSON.stringify({ username, pwd }),
    });
    // Save token only in JWT mode
    if (USE_JWT && res.ok && res.data?.token) {
      tokenStorage.set(res.data.token);
    }
    return res;
  },

  signup: (username, pwd, email) =>
    request("/signup.php", {
      method: "POST",
      body: JSON.stringify({ username, pwd, email }),
    }),

  logout: async () => {
    const res = await request("/logout.php", { method: "POST" });
    if (USE_JWT) tokenStorage.remove();
    return res;
  },
};