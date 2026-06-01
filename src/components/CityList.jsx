function CityList({
  cities,
  countryId,
  stateId,
  deleteCity,
}) {
  if (cities.length === 0) {
    return (
      <p className="empty-text">
        No cities in this state.
      </p>
    );
  }

  return (
    <>
      {cities.map((city, index) => (
        <div
          className="city-row"
          key={index}
        >
          <span>{city}</span>

          <button
            className="delete-btn"
            onClick={() =>
              deleteCity(
                countryId,
                stateId,
                index
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
}

export default CityList;