import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AuthContext = createContext(null);

// Restore saved session
const getSavedSession = () => {
  try {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    return {
      token,
      user: token && user ? JSON.parse(user) : null,
    };

  } catch {
    return {
      token: null,
      user: null,
    };
  }
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getSavedSession);

  // Sign in
  const signIn = (user, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    setSession({
      user,
      token,
    });
  };

  // Sign out
  const signOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setSession({
      user: null,
      token: null,
    });
  };

  // Synchronize session across browser tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (
        event.key === "token" ||
        event.key === "user" ||
        event.key === null
      ) {
        setSession(getSavedSession());
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: session.user,
        token: session.token,
        isAuthenticated: Boolean(session.token),
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}