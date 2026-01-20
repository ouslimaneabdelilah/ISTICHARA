const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export const TokenService = {
  getToken() {
    const nameStr = TOKEN_KEY + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1);
      if (c.indexOf(nameStr) === 0) return c.substring(nameStr.length, c.length);
    }
    return null;
  },

  setToken(token) {
    const d = new Date();
    d.setTime(d.getTime() + (24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();
    document.cookie = TOKEN_KEY + "=" + token + ";" + expires + ";path=/;SameSite=Strict";
  },

  removeToken() {
    document.cookie = TOKEN_KEY + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  },

  getUser() {
    const userStr = localStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  removeUser() {
    localStorage.removeItem(USER_KEY);
  },

  clearAuth() {
    this.removeToken();
    this.removeUser();
  },

  isAuthenticated() {
    return !!this.getToken();
  }
};

