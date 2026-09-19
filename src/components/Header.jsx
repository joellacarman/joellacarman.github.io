export function Header({ onAboutClick, onResumeClick }) {
  return (
    <header className="header">
      <h1 className="header-name">
        <span className="first-name">JoElla</span> 
        <span className="last-name">Carman</span>
      </h1>
      <nav className="header-nav">
        <button onClick={onAboutClick} className="header-link">
          About
        </button>
        <button onClick={onResumeClick} className="header-link">
          Resume
        </button>
      </nav>
    </header>
  );
}
