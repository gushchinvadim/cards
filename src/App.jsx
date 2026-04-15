import Card1 from './components/Cards/Card-1';
import Card2 from './components/Cards/Card-2';
import './App.css';

function App() {
  const handleButtonClick = (cardName) => {
    alert(`Clicked button in ${cardName}`);
  };

  return (
    <div className="app">
      {/* <h1>Карточки</h1> */}
      
      <div className="cards-container">
        {/* Карточка 1: с изображением */}
        <Card1 
          image="https://via.placeholder.com/400x200"
          imageAlt="Image cap"
          title="Card title"
          text="Some quick example text to build on the card title and make up the bulk of the card's content."
          buttonText="Go somewhere"
          onButtonClick={() => handleButtonClick('Card 1')}
        />

        {/* Карточка 2: без изображения */}
        <Card2 
          title="Special title treatment"
          text="With supporting text below as a natural lead-in to additional content."
          buttonText="Go somewhere"
          onButtonClick={() => handleButtonClick('Card 2')}
        />
      </div>
    </div>
  );
}

export default App;