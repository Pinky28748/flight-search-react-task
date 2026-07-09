import { useState } from "react";
import flights from "../data/flights";
import "./SearchBar.css";

const SearchBar = ({ setsearchFlights }) => {
  const [source, setSource] = useState("");
  const [destination, setdestination] = useState("");

  const handleSearch = () => {
    const result = flights.filter((flight) => {
      return flight.source === source && flight.destination === destination;
    });

    setsearchFlights(result);
  };

  return (
    <div className="search-container">
      <h2>✈️ Search Flights</h2>

      <div className="search-box">
        <div className="input-group">
          <label>From</label>
          <select value={source} onChange={(e) => setSource(e.target.value)}>
            <option value="">Select Source</option>
            <option value="Pune">Pune</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Chennai">Chennai</option>
            <option value="Goa">Goa</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="Kolkata">Kolkata</option>
          </select>
        </div>

        <div className="input-group">
          <label>To</label>
          <select
            value={destination}
            onChange={(e) => setdestination(e.target.value)}
          >
            <option value="">Select Destination</option>
            <option value="Pune">Pune</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Chennai">Chennai</option>
            <option value="Goa">Goa</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="Kolkata">Kolkata</option>
          </select>
        </div>

        <button onClick={handleSearch} className="search-btn">
          Search Flights
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
