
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


let MoviesArr = [];                            // IN MEMORY DB  (LOCAL STATE)  //

if(localStorage.getItem('MoviesArr')){
   MoviesArr = JSON.parse(localStorage.getItem('MoviesArr'));   
}


// ====================================================== DELETE by (koyelikacodes) ====================================================//
 



// ====================================================== UPDATE by (priyanka) ======================================================//




// ====================================================== EDIT by (priyanka) =======================================================//



// ====================================================== READ by (sajid) ==========================================================//

function onRenderUI (arr) {
    let result = ``;
    arr.forEach((ele, i) => {
        result += `<tr>
                       <td>${i + 1}</td>
                       <td><img src="${ele.MoviePoster}" alt="${ele.MovieName}" class = "movie-poster"></td>
                       <td>${ele.MovieName}</td>
                       <td>${ele.MovieName}</td>
                       <td>${ele.Genre}</td>
                       <td>${ele.ReleaseYear}</td>
                       <td>
                           <button class="btn btn-sm btn-outline-info" onclick=""><i class="fa-solid fa-pen-to-square"></i></button>
                           <button class="btn btn-sm btn-outline-danger" onclick=""><i class="fa-solid fa-trash"></i></button>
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
                    <td>
                       <button class="btn btn-sm btn-outline-info" onclick=""><i class="fa-solid fa-pen-to-square"></i></button>
                       <button class="btn btn-sm btn-danger" onclick=""><i class="fa-solid fa-trash"></i></button>
                   </td>`

    movieContainer.append(tr);
}



movieForm.addEventListener('submit', onMovieAdd);