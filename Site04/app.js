let countries = [];
async function init() {
  const result = await fetch(
    "https://restcountries.com/v4/all?fields=name,capital,population,flag,area,region,languages,currencies,subregion,borders",
  );
  countries = await result.json();
  draw(countries);

  let inputSearch = document.getElementById("campoBusca");
  inputSearch.oninput = (event) => {
    if (event.data === "") {
      draw(countries);
      return;
    }

    draw(
      countries.filter((x) =>
        x.name.common.toLowerCase().includes(inputSearch.value.toLowerCase()),
      ),
    );
  };

  let regionFilter = document.getElementById("filtroRegiao");
  regionFilter.onchange = (event) => {
    draw(
      event.target.value === ""
        ? countries
        : countries.filter(
            (x) => x.region.toLowerCase() === event.target.value.toLowerCase(),
          ),
    );
  };

  const statics = document.getElementById("estatisticas");
  const totalPopulation = countries.reduce(
    (acc, curr) => acc + curr.population,
    0,
  );
  const totalArea = countries.reduce((acc, curr) => acc + curr.area, 0);

  const mediaPopulation = totalPopulation / countries.length;
  const mediaArea = totalPopulation / countries.length;

  statics.innerHTML = `
    <p>População total: ${totalPopulation}</p>
    <p>Área total: ${totalArea}</p>
    <p>Média de população: ${mediaArea}</p>
    <p>Média da área: ${mediaPopulation}</p>
    `;
}

function ordenarPorNome() {
  draw(
    countries.toSorted(
      (a, b) => a.name.common.charCodeAt() - b.name.common.charCodeAt(),
    ),
  );
}

function ordenarPorPopulacao() {
  draw(countries.toSorted((a, b) => b.population - a.population));
}

function ordenarPorArea() {
  draw(countries.toSorted((a, b) => b.area - a.area));
}

function draw(countries) {
  const countryContainer = document.getElementById("listaPaises");
  countryContainer.innerHTML = "";
  countries.forEach((countryData, i) => {
    const country = document.createElement("div");
    country.classList.add("pais");

    country.innerHTML = `
        <img src=${countryData.flag.png}></img>
        <p>Nome: ${countryData.name.common}</p>
        <p>Capital: ${countryData.capital[0]}</p>
        <p>População: ${countryData.population}
      `;

    country.onclick = () => {
      const countryData = countries[i];
      alert(
        `Moeda Local: ${countryData.currencies.map((x) => `${x.name} (${x.symbol})`).join(", ")}\nIdiomas: ${countryData.languages.map((x) => x.name).join(", ")}\nSub-região: ${countryData.subregion}\nFronteiras: ${countryData.borders.join(", ") || "Sem fronteiras"}`,
      );
    };

    countryContainer.appendChild(country);
  });
}

init();
