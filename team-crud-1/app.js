// 7. Delete Movie Function

function onMovieDelete(index) {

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


// 9. Cancel Edit Function

cancelBtn.addEventListener("click", function() {

    movieForm.reset();

    resetForm();

});


// 10. Initial Movie Display

onMovieRender(movieArr);