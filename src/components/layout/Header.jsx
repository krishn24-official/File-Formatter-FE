import "./Header.css";

export default function Header() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <span className="app-header__logo">Report Format Checker</span>
        <span className="app-header__tagline">Upload · Set rules · Fix formatting</span>
      </div>
    </header>
  );
}
