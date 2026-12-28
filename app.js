
const movieNameCtrl = document.getElementById('MovieName');
const posterCtrl = document.getElementById('MoviePoster');
const DirectorCtrl = document.getElementById('director');
const genreCtrl = document.getElementById('genre');
const releaseYearCtrl = document.getElementById('releaseYear');
const heading = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const Updatebtn = document.getElementById('Updatebtn');
const movieContainer = document.getElementById('movieContainer');
const movieForm = document.getElementById('movieForm');


let MoviesArr = [
    {
  MovieID: "mov_101",
  MovieName: "Inception",
  MoviePoster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg",
  Director: "Christopher Nolan",
  ReleaseYear: 2010,
  Genre: ["Sci-Fi", "Action", "Thriller"]
}
];                            // IN MEMORY DB  (LOCAL STATE)  //


if(localStorage.getItem('MoviesArr')){
    MoviesArr = JSON.parse(localStorage.getItem('MoviesArr')) || MoviesArr;   
}

onRenderUI(MoviesArr)

// ====================================================== DELETE by (koyelikacodes) ====================================================//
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

            let Delete_OBJ = MoviesArr.findIndex(
                m => m.MovieID == Delete_ID
            );
            console.log(Delete_OBJ);
            

            if (Delete_OBJ === -1) return;

            MoviesArr.splice(Delete_OBJ, 1);

            localStorage.setItem('MoviesArr', JSON.stringify(MoviesArr));

            movie.closest('tr').remove();

            if (localStorage.getItem('edit_id') === Delete_ID) {
                movieForm.reset();
                localStorage.removeItem('edit_id');
                submitBtn.classList.remove('d-none');
                Updatebtn.classList.add('d-none');
            }

            Swal.fire({
                title: "Deleted!",
                text: "Your movie has been deleted.",
                icon: "success"
            });
        }
    });
}


// ====================================================== UPDATE by (priyanka) ======================================================//

function onUpdate () {
    let Update_id = localStorage.getItem('edit_id');
    let Updated_obj = {
        MovieName : movieNameCtrl.value,
        MoviePoster : posterCtrl.value,
        Director : DirectorCtrl.value,
        Genre : genreCtrl.value,
        ReleaseYear : releaseYearCtrl.value,
        MovieID : Update_id
    }
    let getindex = MoviesArr.findIndex(i => i.MovieID == Update_id);
    MoviesArr[getindex] = Updated_obj;
    localStorage.setItem('MoviesArr', JSON.stringify(MoviesArr));
    movieForm.reset();
    onRenderUI(MoviesArr);
    submitBtn.classList.remove('d-none');
    cancelBtn.classList.add('d-none');
    Updatebtn.classList.add('d-none');
    heading.innerText = "Add Movie"
}


// ====================================================== EDIT by (priyanka) =======================================================//

function onEdit(id) {
    let Edit_id = id.closest('tr').id;
    localStorage.setItem('edit_id', Edit_id);
    let Edit_obj = MoviesArr.find(f => f.MovieID == Edit_id);
    movieNameCtrl.value = Edit_obj.MovieName;
    posterCtrl.value = Edit_obj.MoviePoster;
    DirectorCtrl.value = Edit_obj.Director;
    releaseYearCtrl.value = Edit_obj.ReleaseYear;
    genreCtrl.value = Edit_obj.Genre;

    submitBtn.classList.add('d-none');
    cancelBtn.classList.remove('d-none');
    Updatebtn.classList.remove('d-none');
    heading.innerText = 'Update Movie'
}

function cancelHdl (){
    movieForm.reset();
    submitBtn.classList.remove('d-none');
    Updatebtn.classList.add('d-none');
    cancelBtn.classList.add('d-none');
    heading.innerText = "Add Movie"
}

// ====================================================== READ by (sajid) ==========================================================//

function onRenderUI (arr) {
    let result = ``;
    arr.forEach((ele, i) => {
        result += `<tr id="${ele.MovieID}">
                       <td>${i + 1}</td>
                       <td><img src="${ele.MoviePoster}" alt="${ele.MovieName}" class = "movie-poster"></td>
                       <td>${ele.MovieName}</td>
                       <td>${ele.Director}</td>
                       <td>${ele.Genre}</td>
                       <td>${ele.ReleaseYear}</td>
                       <td class='d-flex justify-content-between'>
                           <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square"></i></button>
                           <button class="btn btn-sm btn-outline-danger" onclick="movieDelete(this)"><i class="fa-solid fa-trash"></i></button>
                       </td>
                   </tr>`
    });
    movieContainer.innerHTML = result;

}

onRenderUI(MoviesArr);


// ========================================================= CREATE by (noman) ========================================================//

function onMovieAdd (eve) {
    eve.preventDefault();
    let MovieObj = {
        MoviePoster : posterCtrl.value,
        MovieName : movieNameCtrl.value,
        Director : DirectorCtrl.value,
        Genre : genreCtrl.value,
        ReleaseYear : releaseYearCtrl.value,
        MovieID : Date.now()
    }

    MoviesArr.push(MovieObj);
    localStorage.setItem('MoviesArr', JSON.stringify(MoviesArr));
    let tr = document.createElement('tr');
    tr.id = MovieObj.MovieID;
    tr.innerHTML = `<td>${MoviesArr.length}</td>
                    <td><img src="${MovieObj.MoviePoster}" alt="${MovieObj.MovieName}" class = "movie-poster"></td>
                    <td>${MovieObj.MovieName}</td>
                    <td>${MovieObj.Director}</td>
                    <td>${MovieObj.Genre}</td>
                    <td>${MovieObj.ReleaseYear}</td>
                    <td class='d-flex justify-content-between'>
                       <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square"></i></button>
                       <button class="btn btn-sm btn-outline-danger" onclick="movieDelete(this)"><i class="fa-solid fa-trash"></i></button>
                   </td>`

    movieContainer.append(tr);
    movieForm.reset();
}



movieForm.addEventListener('submit', onMovieAdd);
Updatebtn.addEventListener('click', onUpdate);
cancelBtn.addEventListener('click',cancelHdl);