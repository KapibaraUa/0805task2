import './ClubHistory.css';

function ClubHistory() {
  const timeline = [
    { year: '1902', event: 'Основание клуба как Madrid Football Club', icon: '🏗️' },
    { year: '1920', event: 'Получение титула «Реал» от короля Альфонсо XIII', icon: '👑' },
    { year: '1947', event: 'Строительство стадиона Сантьяго Бернабеу', icon: '🏟️' },
    { year: '1956', event: 'Первая победа в Кубке европейских чемпионов', icon: '🏆' },
    { year: '1960', event: 'Пять побед подряд в Кубке чемпионов (1956–1960)', icon: '⭐' },
    { year: '2002', event: '100-летие клуба. Эра «Галактикос»', icon: '🌟' },
    { year: '2014', event: 'Десятая победа в Лиге чемпионов — «La Décima»', icon: '🔟' },
    { year: '2022', event: '15-я победа в Лиге чемпионов', icon: '🏆' },
  ];

  return (
    <section className="history" id="history">
      <h2 className="history__title">
        <span className="history__title-icon">📜</span>
        История клуба
      </h2>
      <div className="history__timeline">
        {timeline.map((item, index) => (
          <div className="history__item" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="history__item-dot" />
            <div className="history__item-content">
              <div className="history__item-year">
                <span className="history__item-icon">{item.icon}</span>
                {item.year}
              </div>
              <p className="history__item-event">{item.event}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ClubHistory;
