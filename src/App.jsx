import { useState, useEffect, Suspense } from "react";
import Posts from "./Posts";
import Chat from "./Chat";
import Login from "./Login";

function App() {
  const [view, setView] = useState("posts");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    }
    setIsCheckingAuth(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  if (isCheckingAuth) {
    return (
      <div className="glass-container" style={{ textAlign: "center", padding: "4rem" }}>
        <div className="spinner" style={{ margin: "0 auto" }}></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div style={{ width: "100%" }}>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
          background: "rgba(255,255,255,0.03)",
          padding: "1rem 2rem",
          borderRadius: "16px",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.08)"
        }}
      >
        <div style={{ display: "flex", gap: "1rem" }}>
          <button
            className={`btn ${view === "posts" ? "btn-primary" : ""}`}
            style={{ background: view === "posts" ? "" : "transparent" }}
            onClick={() => setView("posts")}
          >
            Posts
          </button>
          <button
            className={`btn ${view === "chat" ? "btn-primary" : ""}`}
            style={{ background: view === "chat" ? "" : "transparent" }}
            onClick={() => setView("chat")}
          >
            Chat
          </button>
        </div>

        <button
          className="btn btn-danger btn-sm"
          onClick={handleLogout}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          Logout
        </button>
      </nav>

      {view === "posts" ? (
        <Suspense
          fallback={
            <div
              className="glass-container"
              style={{ textAlign: "center", padding: "4rem" }}
            >
              <div className="spinner" style={{ margin: "0 auto" }}></div>
              <p style={{ marginTop: "1rem" }}>Loading posts...</p>
            </div>
          }
        >
          <Posts />
        </Suspense>
      ) : (
        <Chat />
      )}
    </div>
  );
}

export default App;

