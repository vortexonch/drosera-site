function generateStats() {
  const username = document.getElementById("usernameInput").value.trim();
  if (!username) {
    alert("Please enter a username");
    return;
  }

  // Random simulated values
  const points = Math.floor(Math.random() * 10000);
  const ranks = ["Seedling", "Sprout", "Bloom", "Venus", "Predator"];
  const rank = ranks[Math.floor(Math.random() * ranks.length)];
  const dro = (Math.random() * 500).toFixed(2) + " $DRO";

  // Update DOM
  document.getElementById("displayName").textContent = username;
  document.getElementById("points").textContent = points;
  document.getElementById("rank").textContent = rank;
  document.getElementById("dro").textContent = dro;

  document.getElementById("results").classList.remove("hidden");
}
