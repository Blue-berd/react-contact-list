export default function AppHeader() {
  return (
    <>
      <header className="header">
        <a className="logo" href="#top">
          <span>p</span> people<span className="logo-dot">.</span>
        </a>
        <div className="header-right">
          <span className="user-pill">
            <i>JS</i> Jay Sardar
          </span>
        </div>
      </header>
      <div className="brand-mark" aria-hidden="true">
        <span className="brand-mark-icon">
          <span />
          <span />
          <span />
        </span>
        <span>people</span>
      </div>
    </>
  );
}
