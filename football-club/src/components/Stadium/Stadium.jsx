import './Stadium.css';

function Stadium() {
  const stats = [
    { label: 'Вместимость', value: '81 044', icon: '🪑' },
    { label: 'Год открытия', value: '1947', icon: '📅' },
    { label: 'Реконструкция', value: '2019–2025', icon: '🔧' },
    { label: 'Стоимость', value: '€1.85 млрд', icon: '💰' },
  ];

  return (
    <section className="stadium" id="stadium">
      <h2 className="stadium__title">
        <span className="stadium__title-icon">🏟️</span>
        Стадион Сантьяго Бернабеу
      </h2>

      <div className="stadium__image-wrapper">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Nuevo_satisfactorio_Santiago_Bernab%C3%A9u_Stadium.jpg/1280px-Nuevo_satisfactorio_Santiago_Bernab%C3%A9u_Stadium.jpg"
          alt="Стадион Сантьяго Бернабеу"
          className="stadium__image"
          loading="lazy"
        />
        <div className="stadium__image-overlay">
          <span>Santiago Bernabéu</span>
        </div>
      </div>

      <div className="stadium__stats">
        {stats.map((stat, index) => (
          <div className="stadium__stat" key={index}>
            <span className="stadium__stat-icon">{stat.icon}</span>
            <span className="stadium__stat-value">{stat.value}</span>
            <span className="stadium__stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      <p className="stadium__description">
        Стадион Сантьяго Бернабеу — легендарная арена, расположенная в центре 
        Мадрида на проспекте Пасео де ла Кастельяна. Назван в честь бывшего 
        президента клуба Сантьяго Бернабеу. После масштабной реконструкции 
        стадион оснащён раздвижной крышей, выдвижным полем и 360-градусным 
        панорамным экраном.
      </p>
    </section>
  );
}

export default Stadium;
