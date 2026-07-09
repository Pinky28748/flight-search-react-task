const Filters = ({
  searchAirline,
  setsearchAirline,
  priceFilter,
  setPriceFilter,
  sortBy,
  setsortBy,
}) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        margin: "30px",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <div>
        <label>Airline</label>
        <br />

        <select
          value={searchAirline}
          onChange={(e) => setsearchAirline(e.target.value)}
        >
          <option value="">All Airlines</option>
          <option value="IndiGo">IndiGo</option>
          <option value="Air India">Air India</option>
          <option value="Vistara">Vistara</option>
          <option value="Akasa Air">Akasa Air</option>
          <option value="SpiceJet">SpiceJet</option>
        </select>
      </div>

      <div>
        <label>Price</label>
        <br />

        <select
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
        >
          <option value="">All Prices</option>
          <option value="3000">Below ₹3000</option>
          <option value="5000">Below ₹5000</option>
          <option value="7000">Below ₹7000</option>
        </select>
      </div>

      <div>
        <label>Sort By</label>
        <br />

        <select value={sortBy} onChange={(e) => setsortBy(e.target.value)}>
          <option value="">Default</option>
          <option value="priceLowToHigh">Price : Low to High</option>

          <option value="priceHighToLow">Price : High to Low</option>

          <option value="departure">Departure Time</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
