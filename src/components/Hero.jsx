import './style/hero.css';

export default function Hero() {
  return (
    <section className="hero-wrapper" id="hero-wrapper">
      <img
        src="https://img.global.news.samsung.com/my/wp-content/uploads/2023/09/Samsung-Eco-Friends-1-1000x561.png"
        alt="Hero-section-image"
      />

      <aside>
        <h2 className="hero-title">Discover the Future of Smart Living</h2>

        <p className="hero-description">
          Explore cutting-edge technology designed to simplify your life — from
          powerful smartphones to immersive home entertainment and smart
          appliances.
        </p>

        <a className="go-shopping-button" href="#card-layout">
          Go Shopping &rarr;
        </a>
      </aside>
    </section>
  );
}
