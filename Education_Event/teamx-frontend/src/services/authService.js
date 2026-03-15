const TOKEN_KEY = "token";
const ROLE_KEY = "role";

const authService = {
  saveToken: (token) => {
    localStorage.setItem(TOKEN_KEY, token);
  },
  getToken: () => {
    return localStorage.getItem(TOKEN_KEY);
  },
  setRole: (role) => {
    localStorage.setItem(ROLE_KEY, role);
  },
  getRole: () => {
    return localStorage.getItem(ROLE_KEY);
  },
  isLoggedIn: () => {
    return !!localStorage.getItem(TOKEN_KEY);
  },
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
  },
};

export default authService;
