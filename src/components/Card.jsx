import './style/card.css';

export default function Card({ name, imgUrl, price, discount }) {
  const newPrice = price - (price * discount) / 100;

  return (
    <figure className="card">
      {discount > 0 && <span className="discount-badge">-{discount}%</span>}

      <img src={imgUrl} alt={name} />

      <figcaption>{name}</figcaption>

      <div className="price-wrapper">
        {discount > 0 ? (
          <>
            <p className="old-price">${price}</p>
            <p className="new-price">${newPrice.toFixed(2)}</p>
          </>
        ) : (
          <p className="new-price">${price.toFixed(2)}</p>
        )}
      </div>

      <button className="buy-btn">Buy</button>
    </figure>
  );
}
