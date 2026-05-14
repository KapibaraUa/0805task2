import './App.css';
import ClubInfo from './components/ClubInfo/ClubInfo';
import Achievements from './components/Achievements/Achievements';
import TeamRoster from './components/TeamRoster/TeamRoster';
import ClubHistory from './components/ClubHistory/ClubHistory';
import Stadium from './components/Stadium/Stadium';

function App() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <nav className="app__nav">
        <button className="app__nav-link" onClick={() => scrollTo('club-info')}>О клубе</button>
        <button className="app__nav-link" onClick={() => scrollTo('achievements')}>Достижения</button>
        <button className="app__nav-link" onClick={() => scrollTo('roster')}>Состав</button>
        <button className="app__nav-link" onClick={() => scrollTo('history')}>История</button>
        <button className="app__nav-link" onClick={() => scrollTo('stadium')}>Стадион</button>
      </nav>

      <header className="app__hero">
        <p className="app__hero-subtitle">⚽ Фан-сайт</p>
        <h1 className="app__hero-title">Реал Мадрид</h1>
        <p className="app__hero-desc">
          Самый титулованный футбольный клуб мира. 15 побед в Лиге чемпионов, 
          36 чемпионств Испании и более 120 лет истории.
        </p>
      </header>

      <ClubInfo />
      <Achievements />
      <TeamRoster />
      <ClubHistory />
      <Stadium />

      <footer className="app__footer">
        <p>
          © 2026 <span className="app__footer-accent">Реал Мадрид</span> — Фан-проект. 
          Все права принадлежат правообладателям.
        </p>
      </footer>
    </div>
  );
}

export default App;
