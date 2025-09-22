document.addEventListener("DOMContentLoaded", function () {
  async function makeRequest(value, type = "name") {
    try {
      let response = await fetch(
        type === "name"
          ? `https://restcountries.com/v3.1/name/${value}`
          : `https://restcountries.com/v3.1/alpha/${value}`
      );
      return await response.json();
    } catch (error) {
      console.log("error apeared: " + error.message);
    }
  }

  function generateHTML(div, country) {
    let countriesDive = document.querySelector(div);
    if (div === ".countries") {
      countriesDive.innerHTML = "";
    }
    let countryDiv = document.createElement("div");
    countryDiv.classList.add("country-card");
    let flag = document.createElement("img");
    flag.src = country.flags.png;
    let name = document.createElement("h2");
    name.textContent = country.name.common;
    let capital = document.createElement("p");
    capital.textContent = `Capital: ${
      country.capital ? country.capital : "N/A"
    }`;
    let region = document.createElement("p");
    region.textContent = `Region: ${country.region}`;
    let population = document.createElement("p");
    population.textContent = `Population: ${country.population}`;
    countriesDive.appendChild(countryDiv);
    countryDiv.appendChild(flag);
    countryDiv.appendChild(name);
    countryDiv.appendChild(capital);
    countryDiv.appendChild(region);
    countryDiv.appendChild(population);
    console.log(country);
  }

  async function displayCountries(div, testValue) {
    try {
      let value = document.querySelector(".search").value;
      let countryResponse = await makeRequest(value ? value : testValue);
      generateHTML(div, countryResponse[0]);
      let { borderDiv, country } = {
        borderDiv: ".adjacentCountries",
        country: countryResponse[0],
      };
      let borderCountries;
      if (country.borders) {
        document.querySelector(borderDiv).innerHTML = "";
        borderCountries = await Promise.all(
          country.borders.map((border) => {
            return makeRequest(border, "alpha");
          })
        );
      } else {
        throw new Error("No adjacent countries");
      }
      document.querySelector(".adjanceH1").style.display = "block";
      borderCountries.forEach((countryData) => {
        generateHTML(borderDiv, countryData[0]);
      });
    } catch (err) {
      errorHandler(err);
      throw err;
    }
  }

  function errorHandler(err) {
    const div = document.querySelector(".adjacentCountries");
    div.insertAdjacentHTML("beforeend", `<p>Error: ${err.message}</p>`);
    div.style.color = "red";
    div.style.fontSize = "20px";
    console.log(err);
  }
  document
    .querySelector(".search-btn")
    .addEventListener("click", () => displayCountries(".countries"));
  console.log("appication ended");
  //pre value
  (async function () {
    try {
      displayCountries(".countries", "sakartvelo");

      if (result.ok) {
        console.log("aplication worked well");
      } else {
        throw err;
      }
    } catch (err) {
      console.log("Error occured: " + err.message);
    }
  })();
});
