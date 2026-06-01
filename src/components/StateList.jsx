import CityList from "./CityList";

function StateList({
  countryId,
  states,
  editState,
  deleteState,
  addCity,
  deleteCity,
}) {
  if (states.length === 0) {
    return (
      <p className="empty-text">
        No states — add a state under
        this country.
      </p>
    );
  }

  return (
    <>
      {states.map((state) => (
        <div
          className="state-card"
          key={state.id}
        >
          <div className="state-header">
            <h3>{state.name}</h3>

            <div className="action-buttons">
              <button
                className="edit-btn"
                onClick={() =>
                  editState(
                    countryId,
                    state.id
                  )
                }
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteState(
                    countryId,
                    state.id
                  )
                }
              >
                Delete
              </button>

              <button
                className="add-btn"
                onClick={() =>
                  addCity(
                    countryId,
                    state.id
                  )
                }
              >
                + City
              </button>
            </div>
          </div>

          <CityList
            cities={state.cities}
            countryId={countryId}
            stateId={state.id}
            deleteCity={deleteCity}
          />
        </div>
      ))}
    </>
  );
}

export default StateList;