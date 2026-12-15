const cl= console.log();



const movieForm=document.getElementById("movieForm");
const poster_control=document.getElementById("movie-poster")
const moviename_control=document.getElementById("movie-name");
const moviedirector_control=document.getElementById("movie-director");
const moviegenre_control=document.getElementById("movie-genre");
const movieReleaseYear_control=document.getElementById("movie-release-year");


let movieArr=[]                   //in memory DB

///---------------------------------create functionality  [Noman Shaikh]----------------------------------------------

function onmoviesAdd(eve){
    eve.preventDefault();
    let movie_obj={
        poster:poster_control.value,              //poster => to add movie img using URL
        movieName:moviename_control.value,
        director:moviedirector_control.value,
        genre:moviegenre_control.value,
        releaseYear:movieReleaseYear_control.value,
    }
    movieForm.reset()
    movieArr.push(movie_obj);
    console.log(movieArr)
}

movieForm.addEventListener("submit",onmoviesAdd);
