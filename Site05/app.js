let cachedFilms = [];
let catalogType = "";

async function init() {
  const apiKey = document.getElementById("chaveApi");

  apiKey.oninput = async () => {
    if (apiKey.value.length !== 8) return;
    const films = await makeRequest(apiKey.value);
    if (!films) {
      catalogContainer.innerHTML = "<p>A chave de API está inválida</p>";
      return;
    }
  };

  const searchContainer = document.getElementById("campoBusca");
  searchContainer.oninput = async () => {
    films = await makeRequest(
      apiKey.value,
      `s=${searchContainer.value}${catalogType !== "" ? `&type=${catalogType}` : ""}`,
    );

    if (films.Response === "True") {
      cachedFilms = films.Search;
      draw(films.Search);
    }
  };

  const catalogSelectContainer = document.getElementById("filtroCatalogo");
  catalogSelectContainer.onchange = async () => {
    catalogType = catalogSelectContainer.value;
    films = await makeRequest(
      apiKey.value,
      `s=${searchContainer.value}${catalogType !== "" ? `&type=${catalogType}` : ""}`,
    );
    if (films.Response === "True") {
      cachedFilms = films.Search;
      draw(films.Search);
    }
  };
}

function draw(films) {
  const catalogContainer = document.getElementById("listaCatalogo");
  catalogContainer.innerHTML = "";

  films.forEach((film) => {
    const catalogContent = document.createElement("div");
    catalogContent.classList.add("catalogo");

    catalogContent.innerHTML = `<img src="${film.Poster}"></src><p>Titulo: ${film.Title}</p><p>Ano: ${film.Year}</p><p>Tipo: ${film.Type}</p>`;
    catalogContainer.appendChild(catalogContent);
  });
}

function ordenarPorNome() {
  draw(cachedFilms.sort((a, b) => a.Title.charCodeAt() - b.Title.charCodeAt()));
}

function ordenarPorAno() {
  draw(
    cachedFilms.sort(
      (a, b) => parseInt(b.Year.split("-")[0]) - parseInt(a.Year.split("-")[0]),
    ),
  );
}

async function makeRequest(apiKey, parameters) {
  const result = await fetch(
    `https://www.omdbapi.com/?apikey=${apiKey}${parameters && parameters.length > 0 ? `&${parameters}` : ""}`,
  );
  if (result.status === 401) return;

  return await result.json();
}

init();
