const cl= console.log();

let movieArr = JSON.parse(localStorage.getItem("movies")) || [];




let editIndex = -1;



movieForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let movieObj = {
        poster: poster.value.trim(),
        movieName: movieName.value.trim(),
        director: director.value.trim(),
        genre: genre.value,
        releaseYear: releaseYear.value
    };

    /

    if (editIndex !== -1) {

        movieArr[editIndex] = movieObj;

        alert("Movie Updated Successfully!");

        editIndex = -1;

    }

    

    else {

        movieArr.push(movieObj);

        alert("Movie Added Successfully!");

    }

    
    localStorage.setItem("movies", JSON.stringify(movieArr));

    

    movieForm.reset();

    resetForm();

    

    onMovieRender(movieArr);

});




function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

function onMovieRender(movie) {

    let result = "";

    movie.forEach((element, i) => {

        result += `
            <tr>

                <td>${i + 1}</td>

                <td>
                    <img src="${escapeHTML(element.poster)}"
                         alt="Movie Poster"
                         class="img-fluid">
                </td>

                <td>${escapeHTML(element.movieName)}</td>

                <td>${escapeHTML(element.director)}</td>

                <td>${escapeHTML(element.genre)}</td>

                <td>${escapeHTML(element.releaseYear)}</td>

                <td>

                    <button
                        class="btn btn-sm btn-outline-primary edit-btn"
                        onclick="onMovieEdit(${i})">

                        <i class="fa-regular fa-pen-to-square"></i>
                        Edit

                    </button>

                    <button
                        class="btn btn-sm btn-outline-danger delete-btn"
                        onclick="onMovieDelete(${i})">

                        <i class="fa-solid fa-trash-can"></i>
                        Delete

                    </button>

                </td>

            </tr>
        `;

    });

    movieContainer.innerHTML = result;

}




function onMovieEdit(index) {

    

    let movie = movieArr[index];

    

    poster.value = movie.poster;
    movieName.value = movie.movieName;
    director.value = movie.director;
    genre.value = movie.genre;
    releaseYear.value = movie.releaseYear;

    
    editIndex = index;

    

    submitBtn.innerHTML = '<i class="fa-solid fa-pen"></i> Update Movie';

    formTitle.innerText = "Edit Movie Details";

    cancelBtn.classList.remove("d-none");

    
    movieForm.scrollIntoView({
        behavior: "smooth"
    });

}




function onMovieDelete(index) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this movie?"
    );

    if (confirmDelete) {

        

        movieArr.splice(index, 1);

        

        localStorage.setItem(
            "movies",
            JSON.stringify(movieArr)
        );

        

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




function resetForm() {

    editIndex = -1;

    submitBtn.innerHTML =
        '<i class="fa-solid fa-plus"></i> Add Movie';

    formTitle.innerText = "Add New Movie";

    cancelBtn.classList.add("d-none");

}




cancelBtn.addEventListener("click", function() {

    movieForm.reset();

    resetForm();

});




onMovieRender(movieArr);

