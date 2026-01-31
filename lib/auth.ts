export function jwtDecode(token)

export const getToken = () => localStorage.getItem("token");

export const getUser = () => {
  const token = getToken();
  if (!token) return null;
  return jwtDecode(token) as any;
};

export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/";
};
