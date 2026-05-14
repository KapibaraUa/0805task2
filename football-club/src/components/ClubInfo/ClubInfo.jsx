import './ClubInfo.css';

function ClubInfo() {
  const clubData = {
    name: 'Реал Мадрид',
    fullName: 'Real Madrid Club de Fútbol',
    city: 'Мадрид, Испания',
    founded: '6 марта 1902',
    president: 'Флорентино Перес',
    coach: 'Карло Анчелотти',
    league: 'Ла Лига (Испания)',
    colors: 'Белый и золотой',
    nickname: 'Los Blancos (Сливочные)',
    website: 'realmadrid.com',
  };

  return (
    <section className="club-info" id="club-info">
      <div className="club-info__header">
        <div className="club-info__emblem">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg"
            alt="Герб Реал Мадрид"
            className="club-info__emblem-img"
          />
        </div>
        <div className="club-info__title-block">
          <h1 className="club-info__name">{clubData.name}</h1>
          <p className="club-info__full-name">{clubData.fullName}</p>
          <span className="club-info__badge">Основан в 1902</span>
        </div>
      </div>

      <div className="club-info__details">
        <div className="club-info__detail-item">
          <span className="club-info__detail-icon">🏙️</span>
          <div className="club-info__detail-text">
            <span className="club-info__detail-label">Город</span>
            <span className="club-info__detail-value">{clubData.city}</span>
          </div>
        </div>

        <div className="club-info__detail-item">
          <span className="club-info__detail-icon">📅</span>
          <div className="club-info__detail-text">
            <span className="club-info__detail-label">Дата основания</span>
            <span className="club-info__detail-value">{clubData.founded}</span>
          </div>
        </div>

        <div className="club-info__detail-item">
          <span className="club-info__detail-icon">👔</span>
          <div className="club-info__detail-text">
            <span className="club-info__detail-label">Президент</span>
            <span className="club-info__detail-value">{clubData.president}</span>
          </div>
        </div>

        <div className="club-info__detail-item">
          <span className="club-info__detail-icon">⚽</span>
          <div className="club-info__detail-text">
            <span className="club-info__detail-label">Главный тренер</span>
            <span className="club-info__detail-value">{clubData.coach}</span>
          </div>
        </div>

        <div className="club-info__detail-item">
          <span className="club-info__detail-icon">🏆</span>
          <div className="club-info__detail-text">
            <span className="club-info__detail-label">Лига</span>
            <span className="club-info__detail-value">{clubData.league}</span>
          </div>
        </div>

        <div className="club-info__detail-item">
          <span className="club-info__detail-icon">🎨</span>
          <div className="club-info__detail-text">
            <span className="club-info__detail-label">Цвета клуба</span>
            <span className="club-info__detail-value">{clubData.colors}</span>
          </div>
        </div>

        <div className="club-info__detail-item">
          <span className="club-info__detail-icon">✨</span>
          <div className="club-info__detail-text">
            <span className="club-info__detail-label">Прозвище</span>
            <span className="club-info__detail-value">{clubData.nickname}</span>
          </div>
        </div>

        <div className="club-info__detail-item">
          <span className="club-info__detail-icon">🌐</span>
          <div className="club-info__detail-text">
            <span className="club-info__detail-label">Сайт</span>
            <span className="club-info__detail-value">{clubData.website}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClubInfo;
