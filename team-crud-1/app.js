let movieNameCtrl = document.getElementById('movieName');
let posterCtrl = document.getElementById('poster');
let DirectorCtrl = document.getElementById('director');
let genreCtrl = document.getElementById('genre');
let releaseYearCtrl = document.getElementById('releaseYear');
let heading = document.getElementById('formTitle');
let submitBtn = document.getElementById('submitBtn');
let cancelBtn = document.getElementById('cancelBtn');
let movieContainer = document.getElementById('movieContainer');
let movieForm = document.getElementById('movieForm');

let movies = JSON.parse(localStorage.getItem('movies')) || [];
let editIndex = -1;

function saveMovies() {
  localStorage.setItem('movies', JSON.stringify(movies));
}

function renderMovies() {
  movieContainer.innerHTML = "";
  movies.forEach(function(movie, index) {
    movieContainer.innerHTML += `
    <tr>
      <td>${index + 1}</td>
      <td><img src="${movie.moviePoster}" style="width:60px; height:80px; object-fit:cover;"></td>
      <td>${movie.movieName}</td>
      <td>${movie.Director}</td>
      <td>${movie.Genre}</td>
      <td>${movie.ReleaseYear}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editHdl(${index})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="delHdl(${index})">Delete</button>
      </td>
    </tr>`;
  });
}

function resetForm() {
  movieForm.reset();
  editIndex = -1;
  heading.innerText = "Add New Movie";
  submitBtn.innerText = "Add Movie";
  cancelBtn.classList.add("d-none");
}

movieForm.addEventListener('submit', function(e) {
  e.preventDefault();
  let newMovie = {
    movieName: movieNameCtrl.value,
    moviePoster: posterCtrl.value,
    Director: DirectorCtrl.value,
    Genre: genreCtrl.value,
    ReleaseYear: releaseYearCtrl.value
  };
  if (editIndex === -1) {
    movies.push(newMovie);
  } else {
    movies[editIndex] = newMovie;
      if (editIndex === -1) {
    movies.push(newMovie);
    Swal.fire({
      icon: 'success',
      title: 'Added!',
      text: 'Movie successfully added',
      timer: 1500,
      showConfirmButton: false
    });
  } else {
    movies[editIndex] = newMovie;
    Swal.fire({
      icon: 'success',
      title: 'Updated!',
      text: 'Movie successfully updated',
      timer: 1500,
      showConfirmButton: false
    });
  }
  }
  saveMovies();
  renderMovies();
  resetForm();
});

function editHdl(index) {
  editIndex = index;
  let movie = movies[index];
  movieNameCtrl.value = movie.movieName;
  posterCtrl.value = movie.moviePoster;
  DirectorCtrl.value = movie.Director;
  genreCtrl.value = movie.Genre;
  releaseYearCtrl.value = movie.ReleaseYear;
  heading.innerText = "Update Movie";
  submitBtn.innerText = "Update Movie";
  cancelBtn.classList.remove("d-none");
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function delHdl(index) {
  Swal.fire({
    title: 'Are you sure?',
    text: 'you want to delete this movie?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, Delete!'
  }).then(function(result) {
    if (result.isConfirmed) {
      movies.splice(index, 1);
      saveMovies();
      renderMovies();
      Swal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'Movie deleted successfully',
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
}
cancelBtn.addEventListener('click', function() {
  resetForm();
});

renderMovies();
