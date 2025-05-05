import AuthContext from "../context/AuthContext";

export default function AuthProvider({ children }) {
  const name = {
    name: "John Doe",
  };
  return <AuthContext.Provider value={name}>{children}</AuthContext.Provider>;
}
