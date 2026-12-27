// ================================= DELETE ==============================================//

function movieDelete(movie) {

    let Delete_ID = movie.closest('tr').id;

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#066613",
        cancelButtonColor: "rgb(216, 31, 7)",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            let Delete_OBJ = movieArr.findIndex(
                m => m.MovieId == Delete_ID
            );

            if (Delete_OBJ === -1) return;

            movieArr.splice(Delete_OBJ, 1);

            localStorage.setItem('movieArr', JSON.stringify(movieArr));

            movie.closest('tr').remove();

            if (localStorage.getItem('edit-id') === Delete_ID) {
                movieForm.reset();
                localStorage.removeItem('edit-id');
                btnAdd.classList.remove('d-none');
                btnUpdate.classList.add('d-none');
            }

            Swal.fire({
                title: "Deleted!",
                text: "Your movie has been deleted.",
                icon: "success"
            });
        }
    });
}
