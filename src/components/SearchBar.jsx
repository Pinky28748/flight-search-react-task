import { useState } from "react";
import flights from "../data/flights";

const SearchBar = ({ setsearchFlights }) => {
  const [source, setSource] = useState("");
  const [destination, setdestination] = useState("");

  const handleSearch = () => {
    console.log("handle search");
    const result = flights.filter((flight) => {
      return flight.source === source && flight.destination === destination;
    });
    console.log(result);
    setsearchFlights(result);
  };
  /* const filteredflights = flights.filter((flight) => {
    return flight.source === source && flight.destination === destination;
  });
  console.log(filteredflights); */

  return (
    <>
      <label>Select Source City :</label>
      <select value={source} onChange={(e) => setSource(e.target.value)}>
        <option value="">Select Source</option>
        <option value="Pune">Pune</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Delhi">Delhi</option>
      </select>
      <label>Select Destination:</label>
      <select
        value={destination}
        onChange={(e) => setdestination(e.target.value)}
      >
        <option value="">Select destination</option>
        <option value="Pune">Pune</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Delhi">Delhi</option>
      </select>
      <button onClick={handleSearch}>Search</button>
    </>
  );
};

export default SearchBar;
