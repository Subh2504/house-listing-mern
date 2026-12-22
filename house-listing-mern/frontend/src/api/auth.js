const API_URL = `${import.meta.env.VITE_API_URL}/auth`;

const authRequest = async (endpoint, data) => {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Authentication failed");
  }

  return result;
};

// REGISTER USER
export const registerUser = async (data) => {
  return authRequest("register", data);
};

// LOGIN USER
export const loginUser = async (data) => {
  return authRequest("login", data);
};