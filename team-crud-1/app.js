function editHdl(index) {
  editIndex = index;
  let movie = movies[index];

             movieNameCtrl.value = movie.movieName;
             posterCtrl.value = movie.moviePoster;
             DirectorCtrl.value = movie.Director;
             genreCtrl.value = movie.Genre;
             releaseYearCtrl.value = movie.ReleaseYear;

      heading.innerText = "Edit Movie";
      submitBtn.innerText = "Update Movie";
      cancelBtn.classList.remove("d-none");
}

function updateMovie() {
  let updatedMovie = {
                 movieName: movieNameCtrl.value,
                 moviePoster: posterCtrl.value,
                 Director: DirectorCtrl.value,
                 Genre: genreCtrl.value,
                 ReleaseYear: releaseYearCtrl.value
  };

  movies[editIndex] = updatedMovie;
  saveMovies();
  renderMovies();
  resetForm();
}