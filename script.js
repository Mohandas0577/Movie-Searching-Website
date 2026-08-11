

let mainContent = document.querySelector(".main-content");
let trailer = document.getElementById("movie-trailer-container");
let trailerVideo = document.querySelector("trailer-video")
let movies = document.getElementById("movie-container");

const ApiKey = "6969de70b96b7c3f0ad81dfa4cd43191" ;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";


//Get The Recent Trending Movies
async function getTrendingMovies() {
    try {
        const response = await fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=6969de70b96b7c3f0ad81dfa4cd43191`);
        const data = await response.json();
        movies.innerHTML = "";
        displayMovies(data.results);
    } catch (error) {
        console.log("Error fetching data from TMDB:", error);
    }
}
getTrendingMovies();

//Display The Movies
function displayMovies(moviersult){
  console.log(moviersult) 
  moviersult.forEach(item => {
     const seenMovieIds = new Set();
    if (seenMovieIds.has(item.id)) {
        return; 
      }
    if (!item.poster_path || !item.title || item.vote_count === undefined) {
        console.log(`Skipped incomplete movie: ${item.title || 'Unknown Title'}`);
        return;
    }
    seenMovieIds.add(item.id);

  const posterSrc = item.poster_path && item.id ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : "https://via.placeholder.com/500x750?text=No+Poster";
  
  movies.innerHTML +=`
  <div class="movie-card"  onclick="playTrailer('${item.id}')">
    <div class="movie-img"><img src="${posterSrc}" alt="${item.title}"></div>
    <div class="movie-info">
      <p class="movie-name">${item.title}</p>
      <div class="movie-meta">
        <span><i class="fa-solid fa-mask"></i>${item.release_date}</span>
        <span><i class="fa-solid fa-star"></i>${item.vote_average.toFixed(1)}</span>
      </div>
    </div>
  </div>`
});
}

// play and close the trailer in youtube
async function playTrailer(movieId) {
    mainContent.classList.add("hide-content");
    trailer.classList.remove("trailer-hide");
    trailer.classList.add("trailer-show");

    try {
        // Movie details (Title, Overview, Poster) fetch 
        const movieDetailsResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=6969de70b96b7c3f0ad81dfa4cd43191`);
        const movieDetails = await movieDetailsResponse.json();

        // Movie variables
        const movieTitle = movieDetails.title || "No Title Available";
        const movieOverview = movieDetails.overview || "No overview available for this movie.";
        
        // Poster image check panrom (path illana placeholder image varum)
        const posterSrc = movieDetails.poster_path ? `https://image.tmdb.org/t/p/w500${movieDetails.poster_path}` : "https://via.placeholder.com/500x750?text=No+Poster";

        //Trailer Video fetch
        const videoResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=6969de70b96b7c3f0ad81dfa4cd43191`);
        const videoData = await videoResponse.json();
        
        const officialTrailer = videoData.results.find(video => video.site === "YouTube" && (video.type === "Trailer" || video.type === "Teaser"));

        if (officialTrailer) {
            trailer.innerHTML = `
                <i class="fa-solid fa-arrow-left" id="back-arrow" onclick="closeTrailer()"></i>
                <div class="movie-trailer-details">
                    <div class="movie-trailer">
                        <iframe width="900" height="506"
                            src="https://www.youtube.com/embed/${officialTrailer.key}?autoplay=1"
                            title="YouTube video player"
                            frameborder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowfullscreen class="trailer-video">
                        </iframe>
                    </div>
                    
                    <div class="trailer-details">
                        <div class="trailer-dts-part">
                            <div class="trailer-poster">
                                <img src="${posterSrc}" alt="${movieTitle}" width="150">
                            </div>
                            <div class="trailer-text">
                                <h2>${movieTitle}</h2>
                                <p class="overview">Overview</p>
                                <p class="trailer-overview">${movieOverview}</p>
                            </div>
                        </div>
                    </div>
                </div>`;
        } else {
            alert("Sorry, Trailer not found for this movie!");
            trailer.innerHTML = `
                <i class="fa-solid fa-arrow-left" id="back-arrow" onclick="closeTrailer()"></i>
                <h2>Movie Trailer Not Found</h2>
            `;
        }
    } catch (error) {
        console.error("Error fetching trailer:", error);
    }

}
//trailer closing
function closeTrailer() {
    mainContent.classList.remove("hide-content");
    trailer.classList.remove("trailer-show");
    trailer.classList.add("trailer-hide");
    const iframe = trailer.querySelector(".trailer-video");
    if (iframe) {
      iframe.src = ""; 
    }
    trailer.innerHTML = ""; 
}

//search and filter the movies
const searchBox = document.getElementById("search-box");
searchBox.addEventListener("keypress",async (event)=>{
  if(event.key === "Enter"){
    const searchBoxValues = searchBox.value.trim();
    if(searchBoxValues === ""){
       getTrendingMovies();
      return;
    }
    try{
    const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=6969de70b96b7c3f0ad81dfa4cd43191&query=${searchBoxValues}`);
    const backData = await response.json();
    movies.innerHTML = "";
    displayMovies(backData.results)
    }catch(error){
      console.error("Error On Searching Movies",error);
    }
  }
})


