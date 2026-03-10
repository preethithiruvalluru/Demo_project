import { useEffect, useState } from "react";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark((v) => !v)}
      className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 hover:border-primary-500 hover:text-white transition"
    >
      <span className="mr-2">{isDark ? "Dark" : "Light"} mode</span>
      <span
        className={`h-4 w-4 rounded-full transition ${
          isDark ? "bg-primary-500" : "bg-amber-400"
        }`}
      />
    </button>
  );
}

export default ThemeToggle;

