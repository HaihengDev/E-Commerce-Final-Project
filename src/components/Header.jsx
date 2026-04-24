import NavBar from './NavBar';
import './style/header.css';

export default function Header() {
  return (
    <header>
      <a href="#hero-wrapper">Samsung</a>

      <NavBar />

      <aside>
        <div className="top">
          <a href="#">Support</a>
          <a href="#">For Business&#x2197;</a>
        </div>

        <div className="bottom">
          <i className="fa-solid fa-magnifying-glass"></i>
          <i className="fa-regular fa-circle-user"></i>
        </div>
      </aside>
    </header>
  );
}
