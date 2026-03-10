import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AuthPage() {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        const response = await api.login(email, password);
        if (response.access_token) {
          localStorage.setItem("access_token", response.access_token);
          localStorage.setItem("user_role", role);
          navigate(role === "student" ? "/student" : "/instructor");
        }
      } else {
        const response = await api.register({
          email,
          password,
          full_name: fullName,
          role,
        });
        if (response.id) {
          setMode("login");
          setError("");
        }
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/70">
        <div className="mb-4">
          <div className="text-sm font-semibold text-slate-100">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Sign in to access your LearnPulse AI dashboard.
          </p>
        </div>
        <div className="flex mb-4 rounded-full bg-slate-950/80 p-1 border border-slate-800 text-xs">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 rounded-full py-1.5 ${
              mode === "login"
                ? "bg-primary-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("register")}
            className={`flex-1 rounded-full py-1.5 ${
              mode === "register"
                ? "bg-primary-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            Register
          </button>
        </div>
        <form className="space-y-3 text-xs" onSubmit={handleSubmit}>
          <div className="flex gap-2 mb-2">
            <button
              type="button"
              onClick={() => setRole("student")}
              className={`flex-1 rounded-full border px-2 py-1 ${
                role === "student"
                  ? "border-primary-500 bg-primary-500/20 text-primary-100"
                  : "border-slate-700 text-slate-300"
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => setRole("instructor")}
              className={`flex-1 rounded-full border px-2 py-1 ${
                role === "instructor"
                  ? "border-primary-500 bg-primary-500/20 text-primary-100"
                  : "border-slate-700 text-slate-300"
              }`}
            >
              Instructor
            </button>
          </div>
          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-red-300 text-xs">
              {error}
            </div>
          )}
          <div>
            <label className="block mb-1 text-slate-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl bg-slate-950/80 border border-slate-700 px-3 py-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block mb-1 text-slate-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl bg-slate-950/80 border border-slate-700 px-3 py-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none"
            />
          </div>
          {mode === "register" && (
            <div>
              <label className="block mb-1 text-slate-300">Full name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full rounded-xl bg-slate-950/80 border border-slate-700 px-3 py-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none"
              />
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-xl bg-primary-600 text-white py-2 text-xs font-medium hover:bg-primary-500 disabled:opacity-50"
          >
            {loading ? "Loading..." : mode === "login" ? "Continue" : "Create account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthPage;

