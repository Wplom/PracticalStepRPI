import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';

const steps = ['Идея', 'Подход', 'Результат'];

export default function HomePage() {
    return (
        <div className="shell">
            <Header />

            <main className="home">
                <Hero />

                <ol className="steps">
                    {steps.map((step, index) => (
                        <li key={step} className="step">
                            <span className="step-number">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <span>{step}</span>
                        </li>
                    ))}
                </ol>

                <p className="variant">Вариант 11 / 30</p>
            </main>
        </div>
    );
}