// The signed-in profile. The session itself is an HttpOnly cookie; this only mirrors its expiry.
const KEY = "user";

export const getUser = () => {
  try {
    const user = JSON.parse(localStorage.getItem(KEY));
    return user?.sessionExpiresAt > Date.now() ? user : null;
  } catch (error) {
    console.error("Error parsing user data from localStorage:", error);
    return null;
  }
};

export const saveUser = (user) => localStorage.setItem(KEY, JSON.stringify(user));

export const clearUser = () => localStorage.removeItem(KEY);
