import FlightList from "../components/FlightList";
import SearchBar from "../components/SearchBar";
import { useState } from "react";

const Home = () => {
  const [searchFlights, setsearchFlights] = useState([]);

  return (
    <>
      <SearchBar setsearchFlights={setsearchFlights} />
      <FlightList searchFlights={searchFlights} />
    </>
  );
};

export default Home;
