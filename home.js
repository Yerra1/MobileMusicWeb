(() => {
  const rows = [
    ["City Lights","Kei Onyx","3:42","c4"],
    ["Falling Fast","Tyler Cruz","3:08","c6"],
    ["Electric Dream Soul","Zaro","3:56","c7"],
    ["Gravity Dreams","Luna","4:12","c1"],
    ["City Lights","Kei Onyx","3:42","c4"],
    ["Falling Fast","Tyler Cruz","3:08","c6"],
    ["Into You Forever","Mikael","3:25","c5"]
  ];
  const root = document.querySelector("#homeTrackList");
  if (!root) return;
  rows.forEach(([name, artist, duration, art], index) => {
    const row = document.createElement("div");
    row.className = "home-track";
    row.innerHTML = `<span class="home-track-art album-art ${art}" aria-hidden="true"></span>
      <span class="home-track-copy"><span class="home-track-name"></span><span class="home-track-artist"></span></span>
      <span class="home-track-duration"></span><button class="home-track-more" type="button" aria-label="More options for track">···</button>`;
    row.querySelector(".home-track-name").textContent = name;
    row.querySelector(".home-track-artist").textContent = artist;
    row.querySelector(".home-track-duration").textContent = duration;
    row.querySelector(".home-track-more").addEventListener("click", () => {
      const button = row.querySelector(".home-track-more");
      button.textContent = button.textContent === "♥" ? "···" : "♥";
      button.setAttribute("aria-label", button.textContent === "♥" ? "Remove from favorites" : "Add to favorites");
    });
    root.appendChild(row);
  });
  document.querySelector("#homeSearch")?.addEventListener("keydown", event => {
    if (event.key === "Enter") window.location.href = "search.html?q=" + encodeURIComponent(event.currentTarget.value);
  });
})();