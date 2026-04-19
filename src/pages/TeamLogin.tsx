import { useState } from "react";
import { Link } from "react-router-dom";

const TeamLogin = () => {
  const [credentials, setCredentials] = useState({ user: "", pass: "" });
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!credentials.user || !credentials.pass) {
      setError("Please enter both username and password.");
      return;
    }
    setError("Authentication is not yet configured. Connect Lovable Cloud to enable secure team login.");
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-5">
      <div className="bg-dark-2 border border-paper/[0.08] rounded-lg p-12 w-full max-w-[420px] text-center">
        <div className="mb-5">
          <div className="w-10 h-10 bg-primary rounded-full mx-auto mb-3 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
        </div>
        <h2 className="font-display font-semibold text-[32px] text-paper mb-1.5">Team Portal</h2>
        <p className="font-body italic text-sm text-paper/45 mb-8">The Kural editorial team access</p>

        <form onSubmit={handleLogin} className="space-y-3.5 text-left">
          <input
            type="text"
            value={credentials.user}
            onChange={(e) => setCredentials({ ...credentials, user: e.target.value })}
            className="w-full bg-dark-3 border border-paper/10 rounded px-4 py-3.5 font-ui text-[15px] text-paper placeholder:text-paper/30 focus:outline-none focus:border-primary transition-colors"
            placeholder="Username"
            autoComplete="username"
          />
          <input
            type="password"
            value={credentials.pass}
            onChange={(e) => setCredentials({ ...credentials, pass: e.target.value })}
            className="w-full bg-dark-3 border border-paper/10 rounded px-4 py-3.5 font-ui text-[15px] text-paper placeholder:text-paper/30 focus:outline-none focus:border-primary transition-colors"
            placeholder="Password"
            autoComplete="current-password"
          />

          {error && (
            <div className="text-center">
              <p className="font-ui text-[13px] text-coral">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-ui text-[15px] font-semibold py-3.5 rounded hover:bg-coral transition-all cursor-pointer border-none mt-2"
          >
            Sign In
          </button>
        </form>

        <button
          onClick={() => window.history.back()}
          className="font-ui text-[13px] text-paper/30 cursor-pointer mt-5 bg-transparent border-none underline hover:text-paper/60 transition-colors"
        >
          ← Return to main site
        </button>
      </div>
    </div>
  );
};

export default TeamLogin;
