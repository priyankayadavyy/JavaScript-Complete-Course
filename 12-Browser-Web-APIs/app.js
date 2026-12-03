const status = document.querySelector ("#status");

document.querySelector("#save").addEventListener("click", () => {
  localStorage.setItem("course-theme", "dark");
  status.textContent = `Saved theme: ${localStorage.getItem("course-theme")}`;
});

document.querySelector("#locate").addEventListener("click", () => {
  if (!navigator.geolocation) {
    status.textContent = "Geolocation is not available in this browser.";
    return;
  }

  status.textContent = "Waiting for location permission…";
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      status.textContent = `Latitude: ${coords.latitude.toFixed(2)}, longitude: ${coords.longitude.toFixed(2)}`;
    },
    error => {
      status.textContent = `Location unavailable: ${error.message}`;
    }
  );
});
