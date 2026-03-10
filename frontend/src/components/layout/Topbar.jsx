import ThemeToggle from "../shared/ThemeToggle";

function Topbar() {
  return (
    <header className="h-14 border-b border-slate-800 flex items-center justify-between px-4 md:px-6 bg-slate-950/80 backdrop-blur">
      <div className="text-sm md:text-base text-slate-300">
        Behavioral insights & drift monitoring
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Topbar;

