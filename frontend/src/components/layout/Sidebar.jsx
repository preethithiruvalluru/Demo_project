import { Link, useLocation } from "react-router-dom";

const navItemsByRole = {
  student: [
    { to: "/student", label: "Dashboard" },
    { to: "/analytics", label: "Analytics" }
  ],
  instructor: [
    { to: "/instructor", label: "Dashboard" },
    { to: "/analytics", label: "Analytics" }
  ]
};

function Sidebar({ role }) {
  const location = useLocation();
  const items = navItemsByRole[role] ?? [];

  return (
    <aside className="hidden md:flex w-64 bg-slate-950 border-r border-slate-900/80 flex-col">
      <div className="px-6 py-5 border-b border-slate-900/80">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-2xl bg-gradient-to-tr from-primary-500 via-sky-400 to-emerald-400 flex items-center justify-center text-xs font-bold text-slate-950">
            LP
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight text-slate-50">
              LearnPulse <span className="text-primary-400">AI</span>
            </div>
            <div className="text-[11px] text-slate-500">
              Learning behavior analytics
            </div>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
        {items.map((item) => {
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-2 rounded-xl px-3 py-2.5 font-medium transition ${
                active
                  ? "bg-slate-900 text-slate-50 border border-slate-700"
                  : "text-slate-300 hover:bg-slate-900 hover:text-slate-50"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-4 pb-4 pt-2 text-[11px] text-slate-500 border-t border-slate-900/80">
        <div>Powered by behavioral drift detection and ML insights.</div>
      </div>
    </aside>
  );
}

export default Sidebar;


