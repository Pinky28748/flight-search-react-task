import "./FlightCard.css";

const FlightCard = ({ flight }) => {
  return (
    <div className="flight-card">
      <div className="flight-left">
        <h2>{flight.airline}</h2>
        <p>{flight.flightNo}</p>
        <span>{flight.class}</span>
      </div>

      <div className="flight-middle">
        <div className="time-section">
          <h3>{flight.departure}</h3>
          <p>{flight.source}</p>
        </div>

        <div className="journey">
          <p>{flight.duration}</p>
          <hr />
          <span>{flight.stops === 0 ? "Non Stop" : "1 Stop"}</span>
        </div>

        <div className="time-section">
          <h3>{flight.arrival}</h3>
          <p>{flight.destination}</p>
        </div>
      </div>

      <div className="flight-right">
        <h2>₹ {flight.price}</h2>
        <p>{flight.date}</p>
        <button>Book Now</button>
      </div>
    </div>
  );
};

export default FlightCard;
