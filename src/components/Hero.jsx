import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section className="hero" >
            <div className="hero-copy">
                <p className="hero-kicker">Цифровая среда</p>

                <h1 id="hero-title">
                    Создаём пространство<br />
                    для ваших идей
                </h1>

                <p className="hero-description">
                    Мы соединяем функциональность, выразительный визуальный язык
                    и внимание к деталям.
                </p>

                <Link className="button catalog-link" to="/catalog">
                    Открыть каталог
                </Link>
            </div>

            <figure className="composition">
                <div className="circle circle-green"  />
                <div className="circle circle-dark"  />
                <figcaption className="composition-caption">
                    Форма • Цвет • Смысл
                </figcaption>
            </figure>
        </section>
    );
}