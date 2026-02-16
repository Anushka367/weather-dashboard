export function saveCity(city) {
  localStorage.setItem("defaultCity", city);
}

export function getCity() {
  return localStorage.getItem("defaultCity") || "Delhi";
}
