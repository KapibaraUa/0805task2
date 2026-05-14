import './Achievements.css';

function Achievements() {
  const trophies = [
    { icon: '🏆', title: 'Лига Чемпионов', count: 15, color: '#c4a35a' },
    { icon: '🥇', title: 'Ла Лига', count: 36, color: '#4ecdc4' },
    { icon: '👑', title: 'Кубок Короля', count: 20, color: '#7b68ee' },
    { icon: '🌍', title: 'Клубный ЧМ', count: 8, color: '#ff6b6b' },
    { icon: '⭐', title: 'Суперкубок Европы', count: 5, color: '#ffd93d' },
    { icon: '🏅', title: 'Суперкубок Испании', count: 13, color: '#6bcb77' },
  ];

  const topScorers = [
    { name: 'Криштиану Роналду', goals: 450, years: '2009–2018' },
    { name: 'Рауль Гонсалес', goals: 323, years: '1994–2010' },
    { name: 'Карим Бензема', goals: 354, years: '2009–2023' },
    { name: 'Альфредо Ди Стефано', goals: 308, years: '1953–1964' },
  ];

  return (
    <section className="achievements" id="achievements">
      <h2 className="achievements__title">
        <span className="achievements__title-icon">🏆</span>
        Достижения клуба
      </h2>

      <div className="achievements__trophies">
        {trophies.map((trophy, index) => (
          <div
            className="achievements__trophy-card"
            key={index}
            style={{
              '--card-accent': trophy.color,
              animationDelay: `${index * 0.1}s`
            }}
          >
            <div className="achievements__trophy-icon">{trophy.icon}</div>
            <div className="achievements__trophy-count">{trophy.count}</div>
            <div className="achievements__trophy-title">{trophy.title}</div>
          </div>
        ))}
      </div>

      <div className="achievements__scorers">
        <h3 className="achievements__subtitle">Лучшие бомбардиры в истории</h3>
        <div className="achievements__scorers-list">
          {topScorers.map((scorer, index) => (
            <div className="achievements__scorer-row" key={index}>
              <div className="achievements__scorer-rank">#{index + 1}</div>
              <div className="achievements__scorer-info">
                <span className="achievements__scorer-name">{scorer.name}</span>
                <span className="achievements__scorer-years">{scorer.years}</span>
              </div>
              <div className="achievements__scorer-goals">
                <span className="achievements__scorer-goals-num">{scorer.goals}</span>
                <span className="achievements__scorer-goals-label">голов</span>
              </div>
              <div
                className="achievements__scorer-bar"
                style={{ width: `${(scorer.goals / 450) * 100}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
