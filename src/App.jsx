import CardList from './components/CardList/CardList';
import cardsData from './data';
import './App.css';

function App() {
  return (
    <div className="App">
      <CardList cards={cardsData} />
    </div>
  );
}

export default App;