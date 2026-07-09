import FlightCard from "./FlightCard";

const FlightList = ({ searchFlights }) => {
  return (
    <>
      <h1>FlightList</h1>
      {searchFlights.map((flight) => (
        <FlightCard flight={flight} />
      ))}
    </>
  );
};
export default FlightList;
