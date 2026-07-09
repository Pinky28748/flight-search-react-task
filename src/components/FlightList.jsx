import FlightCard from "./FlightCard";
import "./FlightList.css";

const FlightList = ({ searchFlights }) => {
  return (
    <div className="flight-list">
      <h2>{searchFlights.length} Flights Found</h2>

      {searchFlights.length === 0 ? (
        <div className="empty-state">
          <h3>No Flights Found ✈️</h3>
          <p>Select source and destination to search flights.</p>
        </div>
      ) : (
        searchFlights.map((flight) => (
          <FlightCard key={flight.id} flight={flight} />
        ))
      )}
    </div>
  );
};

export default FlightList;
