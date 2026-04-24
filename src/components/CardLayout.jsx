import Card from './Card';
import data from '../data/data.json';
import './style/cardlayout.css';

export default function CardLayout() {
  return (
    <section id="card-layout">
      {data.map((item) => (
        <Card
          key={item.id}
          name={item.name}
          imgUrl={item.imgUrl}
          price={item.price}
          discount={item.discount}
        />
      ))}
    </section>
  );
}
