
const movieForm=document.getElementById("movieForm");
const poster_control=document.getElementById("movie-poster")
const moviename_control=document.getElementById("movie-name");
const moviedirector_control=document.getElementById("movie-director");
const moviegenre_control=document.getElementById("movie-genre");
const movieReleaseYear_control=document.getElementById("movie-release-year");
const movieContainer=document.getElementById("movie-container");


let movieArr=[]                   //in memory DB


if(localStorage.getItem('movieArr')){
    movieArr = JSON.parse(localStorage.getItem('movieArr'))
}



// ========================================================== READ BY--(SAJID) ============================================================================//

function onMovieRender (movie){
    let result = ``;
    movie.forEach((element,i) => {
        result+=   ` <tr>
                        <td>${i + 1}</td>
                        <td><img src="${element.poster}" alt="" class="img-fluid"></td>
                        <td>${element.movieName}</td>
                        <td>${element.director}}</td>
                        <td>${element.genre}</td>
                        <td>${element.releaseYear}</td>
                        <td class="d-flex justify-content-between">
                            <button class="btn-sm btn-outline-primary"><i class="fa-regular fa-pen-to-square"></i></button>
                            <button class="btn-sm btn-outline-primary"><i class="fa-solid fa-trash-can"></i></button>
                        </td>
                    </tr>`
    });
    movieContainer.innerHTML = result;
}

onMovieRender(movieArr);



///---------------------------------create functionality  [Noman Shaikh]----------------------------------------------

function onmoviesAdd(eve){
    eve.preventDefault();
    let movie_obj={
        poster : poster_control.value,              
        movieName : moviename_control.value,
        director : moviedirector_control.value,
        genre : moviegenre_control.value,
        releaseYear : movieReleaseYear_control.value,
        movieID : crypto.randomUUID()
    }
    movieArr.push(movie_obj);
    localStorage.setItem('movieArr', JSON.stringify(movieArr))


    // creating render functionality to create only new tr//
    let tr = document.createElement('tr');
    tr.id = movie_obj.movieID;
    tr.innerHTML= ` <tr>
                        <td>${movie_obj.length}</td>
                        <td><img src="${movie_obj.poster}}" alt="" class="img-fluid"></td>
                        <td>${movie_obj.movieName}}</td>
                        <td>${movie_obj.director}</td>
                        <td>${movie_obj.genre}</td>
                        <td>${movie_obj.releaseYear}</td>
                        <td class="d-flex justify-content-between">
                            <button class="btn-sm btn-outline-primary"><i class="fa-regular fa-pen-to-square"></i></button>
                            <button class="btn-sm btn-outline-primary"><i class="fa-solid fa-trash-can"></i></button>
                        </td>
                    </tr>`
    movieContainer.append(tr);

    movieForm.reset();

}

movieForm.addEventListener("submit",onmoviesAdd);
