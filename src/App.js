import { useState } from "react";
import "./styles/App.css";
import CountryList from "./components/CountryList";

function App() {
  const [countries, setCountries] = useState([
    {
      id: 1,
      name: "India",
      states: [
        {
          id: 1,
          name: "Karnataka",
          cities: ["Bengaluru", "Mysuru"],
        },
        {
          id: 2,
          name: "Atlas State",
          cities: [],
        },
      ],
    },
    {
      id: 2,
      name: "Atlas Country",
      states: [],
    },
  ]);

  const addCountry = () => {
    const countryName = prompt("Enter country name");

    if (!countryName) return;

    setCountries([
      ...countries,
      {
        id: Date.now(),
        name: countryName,
        states: [],
      },
    ]);
  };

  const editCountry = (countryId) => {
    if (
      // eslint-disable-next-line no-restricted-globals
      !confirm(
        "Are you sure you want to edit this country?"
      )
    )
      return;

    const newName = prompt(
      "Enter new country name"
    );

    if (!newName) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? { ...country, name: newName }
          : country
      )
    );
  };

  const deleteCountry = (countryId) => {
    if (
      // eslint-disable-next-line no-restricted-globals
      !confirm(
        "Are you sure you want to delete this country?"
      )
    )
      return;

    setCountries(
      countries.filter(
        (country) => country.id !== countryId
      )
    );
  };

  const addState = (countryId) => {
    const stateName = prompt(
      "Enter state name"
    );

    if (!stateName) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: [
                ...country.states,
                {
                  id: Date.now(),
                  name: stateName,
                  cities: [],
                },
              ],
            }
          : country
      )
    );
  };

  const editState = (countryId, stateId) => {
    if (
      // eslint-disable-next-line no-restricted-globals
      !confirm(
        "Are you sure you want to edit this state?"
      )
    )
      return;

    const newName = prompt(
      "Enter new state name"
    );

    if (!newName) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map(
                (state) =>
                  state.id === stateId
                    ? {
                        ...state,
                        name: newName,
                      }
                    : state
              ),
            }
          : country
      )
    );
  };

  const deleteState = (
    countryId,
    stateId
  ) => {
    if (
      // eslint-disable-next-line no-restricted-globals
      !confirm(
        "Are you sure you want to delete this state?"
      )
    )
      return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states:
                country.states.filter(
                  (state) =>
                    state.id !== stateId
                ),
            }
          : country
      )
    );
  };

  const addCity = (
    countryId,
    stateId
  ) => {
    const cityName = prompt(
      "Enter city name"
    );

    if (!cityName) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map(
                (state) =>
                  state.id === stateId
                    ? {
                        ...state,
                        cities: [
                          ...state.cities,
                          cityName,
                        ],
                      }
                    : state
              ),
            }
          : country
      )
    );
  };

  const deleteCity = (
    countryId,
    stateId,
    cityIndex
  ) => {
    if (
      // eslint-disable-next-line no-restricted-globals
      !confirm(
        "Are you sure you want to delete this city?"
      )
    )
      return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map(
                (state) =>
                  state.id === stateId
                    ? {
                        ...state,
                        cities:
                          state.cities.filter(
                            (
                              _,
                              index
                            ) =>
                              index !==
                              cityIndex
                          ),
                      }
                    : state
              ),
            }
          : country
      )
    );
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">
          Geo ledger
        </h1>

        <p className="subtitle">
          Country → State → City
          (CRUD, prompts &
          confirms)
        </p>

        <button
          className="add-country-btn"
          onClick={addCountry}
        >
          + Add country
        </button>

        <CountryList
          countries={countries}
          editCountry={editCountry}
          deleteCountry={deleteCountry}
          addState={addState}
          editState={editState}
          deleteState={deleteState}
          addCity={addCity}
          deleteCity={deleteCity}
        />
      </div>
    </div>
  );
}

export default App;