import './Cards.css';

function Card1({ 
  image = 'https://via.placeholder.com/400x200',
  imageAlt = 'Image cap',
  title = 'Card title',
  text = 'Some quick example text to build on the card title and make up the bulk of the card\'s content.',
  buttonText = 'Go somewhere',
  onButtonClick 
}) {
  return (
    <div className="card card-1">
      <img 
        src={image} 
        className="card-img-top" 
        alt={imageAlt} 
      />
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

export default Card1;