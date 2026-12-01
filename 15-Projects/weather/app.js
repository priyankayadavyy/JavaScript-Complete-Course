const form = document.querySelector("#form");
const cityInput = document.querySelector("#city");
const status = document.querySelector("#status");
const result = document.querySelector("#result");

form.addEventListener("submit", async event => {
  event.preventDefault();
  result.replaceChildren();
  status.textContent = "Loading…";

  try {
    const searchUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
    searchUrl.search = new URLSearchParams({ name: cityInput.value.trim(), count: "1" });
    const searchResponse = await fetch(searchUrl);
    if (!searchResponse.ok) throw new Error("City lookup failed");
    const places = (await searchResponse.json()).results;
    if (!places?.length) throw new Error("City not found");

    const place = places[0];
    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.search = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: "temperature_2m,relative_humidity_2m"
    });
    const forecastResponse = await fetch(forecastUrl);
    if (!forecastResponse.ok) throw new Error("Weather request failed");
    const weather = (await forecastResponse.json()).current;
    const message = document.createElement("p");
    message.textContent = `${place.name}: ${weather.temperature_2m} °C, humidity ${weather.relative_humidity_2m}%`;
    result.append(message);
    status.textContent = "Weather loaded.";
  } catch (error) {
    status.textContent = error.message;
  }
});
