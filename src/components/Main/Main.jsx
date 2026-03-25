import './Main.css';

function Main() {
  const handleClick = () => {
    alert('Я ж просив не сильно тиснути...');
  };

  return (
    <main className="main-container">
      <h1>Дарова, це React додаток</h1>
      <p className="main-text">
        Купа непотрібного тексту, кнопка нижче
      </p>
      <button className="main-button" onClick={handleClick}>
        Не тисни сильно
      </button>
    </main>
  );
}

export default Main;