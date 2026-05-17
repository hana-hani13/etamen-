document.addEventListener("DOMContentLoaded", () => {

  const songs = [
    {
      title: "Uptown Funk",
      artist: "Bruno Mars",
      url: "https://www.youtube.com/embed/OPf0YbXqDm0"
    },
    {
      title: "Happy",
      artist: "Pharrell Williams",
      url: "https://www.youtube.com/embed/ZbZSe6N_BXs"
    },
    {
      title: "3 Daqat",
      artist: "Abu",
      url: "https://www.youtube.com/embed/ejvpVhvKesM"
    }
  ];

  const list = document.getElementById("list");
  const player = document.getElementById("player");

  songs.forEach((song, index) => {
    const div = document.createElement("div");
    div.classList.add("song");

    div.innerHTML = `
      <div>
        <div class="title">${song.title}</div>
        <div class="artist">${song.artist}</div>
      </div>
      <div>▶</div>
    `;

    div.onclick = () => {
      player.src = song.url;

      document.querySelectorAll(".song").forEach(s => s.classList.remove("active"));
      div.classList.add("active");
    };

    if(index === 0) div.classList.add("active");

    list.appendChild(div);
  });

});