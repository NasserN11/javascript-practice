const countryInput = document.getElementById("countryInput");
const button = document.getElementById("searchButton");
const output = document.getElementById("output");

button.addEventListener("click", () => {

    const getCountry = async (countryName) => {

        try {
            const response = await fetch("https://countriesnow.space/api/v0.1/countries/capital");
            const data = await response.json();

            const allCountries = data.data;

            const country = allCountries.find((c) => c.name === countryName);

            if (!country) {
                output.textContent = "Country not found!";
                output.style.color = "red";
                return;
            }

            output.innerHTML = `<p>Name: ${country.name}</p>
                                  <p>Capital: ${country.capital}</p>
                                  <p>Code: ${country.iso2}</p>`;
    
        }
        catch (error) {
            console.log(error);
        }
    }
    getCountry(countryInput.value);
});