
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
                        <td><img src="${element.poster}" alt="" class="movie-poster"></td>
                        <td>${element.movieName}</td>
                        <td>${element.director}</td>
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
    tr.innerHTML= ` 
                        <td>${movieArr.length}</td>
                        <td><img src="${movie_obj.poster}" alt="" class="movie-poster"></td>
                        <td>${movie_obj.movieName}</td>
                        <td>${movie_obj.director}</td>
                        <td>${movie_obj.genre}</td>
                        <td>${movie_obj.releaseYear}</td>
                        <td class="d-flex justify-content-between">
                            <button class="btn-sm btn-outline-primary"><i class="fa-regular fa-pen-to-square"></i></button>
                            <button class="btn-sm btn-outline-primary"><i class="fa-solid fa-trash-can"></i></button>
                        </td>`
                   
    movieContainer.append(tr);

    movieForm.reset();

}

movieForm.addEventListener("submit",onmoviesAdd);




//=============================================================== Delete by (koyelika) ===========================================================//

// 7. Delete Movie Function

function onMovieDelete(id) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this movie?"
    );

    if (confirmDelete) {

        // Remove Movie from Array

        movieArr.splice(index, 1);

        // Save Updated Array

        localStorage.setItem(
            "movies",
            JSON.stringify(movieArr)
        );

        // Reset Form if Deleted Movie was Being Edited

        if (editIndex === index) {

            movieForm.reset();
            resetForm();

        } else if (editIndex > index) {

            editIndex--;

        }

        // Display Updated Movie List

        onMovieRender(movieArr);

        alert("Movie Deleted Successfully!");

    }

}


// 8. Reset Form Function

function resetForm() {

    editIndex = -1;

    submitBtn.innerHTML =
        '<i class="fa-solid fa-plus"></i> Add Movie';

    formTitle.innerText = "Add New Movie";

    cancelBtn.classList.add("d-none");

}


// Cancel Edit Function

cancelBtn.addEventListener("click", function() {

    movieForm.reset();

    resetForm();

});




onMovieRender(movieArr);


// ======================================================================== edit and update by (priyanka) =======================================//

