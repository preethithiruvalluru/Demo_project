function Card({ title, subtitle, children, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-slate-800/80 bg-slate-900/70 px-4 py-4 sm:px-5 sm:py-4 shadow-sm shadow-slate-950/40 ${className}`}
    >
      {(title || subtitle) && (
        <header className="mb-3">
          {title && (
            <h3 className="text-sm font-semibold tracking-tight text-slate-100">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
              {subtitle}
            </p>
          )}
        </header>
      )}
      <div className="text-xs text-slate-200">{children}</div>
    </section>
  );
}

export default Card;


