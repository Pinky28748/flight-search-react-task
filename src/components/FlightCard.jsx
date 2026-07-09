const FlightCard = ({ flight }) => {
  return (
    <>
      <div>
        <h3>{flight.airline}</h3>
        <h2>{flight.source}</h2>
        <h3>{flight.destination}</h3>
        <h3>{flight.price}</h3>
      </div>
    </>
  );
};

export default FlightCard;
