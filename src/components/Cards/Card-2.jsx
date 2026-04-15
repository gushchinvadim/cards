import './Cards.css';

function Card2({ 
  title = 'Special title treatment',
  text = 'With supporting text below as a natural lead-in to additional content.',
  buttonText = 'Go somewhere',
  onButtonClick 
}) {
  return (
    <div className="card card-2">
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{text}</p>
        <button className="btn btn-primary" onClick={onButtonClick}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default Card2;