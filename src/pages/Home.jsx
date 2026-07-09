import { useMemo, useState } from "react";

import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import FlightList from "../components/FlightList";

const Home = () => {
  const [searchFlights, setsearchFlights] = useState([]);
  const [searchAirline, setsearchAirline] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [sortBy, setsortBy] = useState("");

  const filterFlights = useMemo(() => {
    let result = [...searchFlights];

    if (searchAirline) {
      result = result.filter((flight) => flight.airline === searchAirline);
    }

    if (priceFilter) {
      result = result.filter((flight) => flight.price <= Number(priceFilter));
    }

    if (sortBy === "priceLowToHigh") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "priceHighToLow") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchFlights, searchAirline, priceFilter, sortBy]);

  return (
    <>
      <SearchBar setsearchFlights={setsearchFlights} />

      <Filters
        searchAirline={searchAirline}
        setsearchAirline={setsearchAirline}
        priceFilter={priceFilter}
        setPriceFilter={setPriceFilter}
        sortBy={sortBy}
        setsortBy={setsortBy}
      />

      <FlightList searchFlights={filterFlights} />
    </>
  );
};

export default Home;
