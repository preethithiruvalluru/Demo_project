import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function AppLayout({ role, children }) {
  return (
    <div className="h-full flex bg-slate-950 text-slate-50">
      <Sidebar role={role} />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
            <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800/80 shadow-xl shadow-slate-950/60 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AppLayout;


