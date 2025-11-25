var gamesList = document.getElementById("gamesList");
var detailsSection = document.getElementById("detailsSection");
var gamesSection = document.getElementById("gamesSection");
var gameDetails = document.getElementById("gameDetails");
var backBtn = document.getElementById("backBtn");

function getGames() {
  var url = "https://free-to-play-games-database.p.rapidapi.com/api/games";
  fetch(url, {
    method: "GET",
    headers: {
      "x-rapidapi-key": "c97a12f0a3msh14b6fae445765d4p13083cjsn7a1bae16efa0",
      "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
    }
  })
  .then(function(response) {
    return response.json(); 
  })
  .then(function(data) {
    displayGames(data);
  })
  .catch(function(error) {
    console.log("errorrrr", error);
  });
}

function displayGames(games) {
  gamesList.innerHTML = "";
  for (var i = 0; i < games.length; i++) {
    var game = games[i];
    var div = document.createElement("div");
    div.className = "col-lg-3 col-md-4 col-sm-6"; 
    div.innerHTML =
      '<div class="game-item bg-dark text-white p-3 rounded shadow-sm h-100" onclick="showDetails(' + game.id + ')">' +
        '<img src="' + game.thumbnail + '" class="img-fluid rounded mb-2" alt="' + game.title + '">' +
        '<h5 class="mt-2">' + game.title + '</h5>' +
        '<p>' + game.short_description.substring(0, 60) + '...</p>' +
        '<p><span class="text-info">' + game.genre + '</span> | ' +
        '<span class="text-warning">' + game.platform + '</span></p>' +
      '</div>';
    gamesList.appendChild(div);
  }
}

function showDetails(id) {
  fetch("https://free-to-play-games-database.p.rapidapi.com/api/game?id=" + id, {
    method: "GET",
    headers: {
      "x-rapidapi-key": "c97a12f0a3msh14b6fae445765d4p13083cjsn7a1bae16efa0",
      "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
    }
  })
  .then(function (response) {
    return response.json();
  })
  .then(function (game) {

    gamesSection.classList.add("hidden");
    detailsSection.classList.remove("hidden");

    gameDetails.innerHTML =
      '<div class="text-center">' +
      '<img src="' + game.thumbnail + '" class="img-fluid mb-3 rounded" alt="' + game.title + '">' +
      '<h3>' + game.title + '</h3>' +
      '<p><strong>Genre:</strong> ' + game.genre + '</p>' +
      '<p><strong>Platform:</strong> ' + game.platform + '</p>' +
      '<p><strong>Description:</strong> ' + game.description.substring(0, 200) + '...</p>' +
      '<a href="' + game.game_url + '" target="_blank" class="btn btn-success">Play Now</a>' +
      '</div>';
  })
  .catch(function (error) {
    console.log("Error:", error);
  });
}

backBtn.addEventListener("click", function () {
  detailsSection.classList.add("hidden");
  gamesSection.classList.remove("hidden");
});

getGames();
