import StateList from "./StateList";

function CountryList({
  countries,
  editCountry,
  deleteCountry,
  addState,
  editState,
  deleteState,
  addCity,
  deleteCity,
}) {
  return (
    <>
      {countries.map((country) => (
        <div
          className="country-card"
          key={country.id}
        >
          <div className="country-header">
            <h2>{country.name}</h2>

            <div className="action-buttons">
              <button
                className="edit-btn"
                onClick={() =>
                  editCountry(country.id)
                }
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteCountry(country.id)
                }
              >
                Delete
              </button>

              <button
                className="add-btn"
                onClick={() =>
                  addState(country.id)
                }
              >
                + State
              </button>
            </div>
          </div>

          <StateList
            countryId={country.id}
            states={country.states}
            editState={editState}
            deleteState={deleteState}
            addCity={addCity}
            deleteCity={deleteCity}
          />
        </div>
      ))}
    </>
  );
}

export default CountryList;