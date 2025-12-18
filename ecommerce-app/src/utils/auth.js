export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const isLoggedIn = () => {
  return localStorage.getItem("loggedIn") === "true";
};

export const logout = () => {
  localStorage.removeItem("loggedIn");
};
