// Fetch count on load
window.onload = () => {
  fetch("/api/count")
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("counter").textContent = data.count;
    });
};

function update(action) {
  fetch("/api/update", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action }),
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("counter").textContent = data.count;
    });
}
