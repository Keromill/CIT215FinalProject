/** @format */
let loggedMovies = ["megamind.jpg", "meet the robinsons.jpg", "red one.jpg", "the perks of being a wallflower.jpg"];
let placeHolderImage = "filmCamera.png";

const createMovies = () => {
    $(".create").on("click", logMovie);
    console.log("Creating basic movie cards");
    let movieList = getMovieList();
    $(".movies").html("");
    movieList.forEach((movie) => {
        console.log(`Adding Movie: ${movie.title}`)
        let imageSrc = movie.title.toLowerCase()+".jpg";
        if(!loggedMovies.includes(imageSrc))
            imageSrc = placeHolderImage;
        let cardMarkup = `
        <div class="card">
            <h2>${movie.title}</h2>
            <img src="./images/${imageSrc}" alt="${movie.title} Poster"/>
        </div>`;
        $(".movies").append(cardMarkup);
        let buttonMarkup = `
        <div><button class="view">View</button><button class="update">Update</button><button class="remove">Remove</button></div>
        <div class="movieInfo"></div>`;
        $(".card").eq(-1).append(buttonMarkup);
        
    });

    $(".movies button").on("click", (event) => {
        const currentButton = $(event.target);
        console.log(currentButton["0"]);
        action(currentButton["0"]);
    });
}

const action = (actionName) => {
    console.log("Performing Action");
    let actionClass = actionName.className;
    console.log(`Current Action: ${actionClass}`);
    let movieIndex = $(`button.${actionClass}`).index(actionName);
    console.log(`Movie Index: ${movieIndex}`);
    console.log(`Movie: ${movies[movieIndex]}`);

    if (movieIndex >= 0)
    {
        $(".movieInfo").eq(movieIndex).html("");
        if (actionClass == "view") {
            viewDetails(movieIndex);
        } else if (actionClass == "update") {
            updateMovie(movieIndex);
        } else if (actionClass == "remove") {
            removeMovie(movieIndex);
        }
    }
}

const logMovie = () => {
    console.log("Logging New Movie");
    $(".logMovie").remove();
    let movieList = getMovieList();
    let mainBody = $(".body");
    mainBody.append(`<div class="card logMovie"></div>`);
    let newMovie = `
    <p>Movie Name: <input type="text" id="movieTitleLog" name="movieTitle" value="" maxlength="15" size="15"/>
    Movie Age Rating: <input type="text" id="movieRatingLog" name="movieRating" value="" maxlength="5" size="5"/> 
    Movie Genre: <input type="text" id="movieGenreLog" name="movieGenre" value="" maxlength="10" size="10"/>
    Lead Star: <input type="text" id="movieStarLog" name="movieStar" value="" maxlength="15" size="15"/>! 
    Recommend? (Please type "true" or "false"): <input type="text" id="movieRecLog" name="movieRec" value="" maxlength="5" size="5"/></p>
    <button class = "save">Log Movie</button>
    `
    $(".logMovie").append(newMovie);

    $(".logMovie").find(".save").on("click", () => {
        let title = $("#movieTitleLog").val();
        let rating = $("#movieRatingLog").val();
        let genre = $("#movieGenreLog").val();
        let leadStar = $("#movieStarLog").val();
        let recommend = false;
        if($("#movieRecLog").val() == "true")
            recommend = true;

        let newMovie = {
            title: title,
            genre: genre,
            ageRating: rating,
            leadStar: leadStar,
            recommend: recommend,
        }

        movieList.push(newMovie);
    
        setTimeout(function () {
            $(".logMovie").remove();
            $(".textBox").eq(1).append(`<p class="statusUpdate">Movie ${title} Succesfully Logged!</p>`);
            setTimeout(function () {
                $(".statusUpdate").remove()
            }, 2000);
            createMovies();
        }, 500);
    });
}

const viewDetails = (movieIndex) => {
    console.log(`Viewing Details of ${movies[movieIndex].title}`);
    let recommend = movies[movieIndex].recommend == true ? "would" : "wouldn't";
    let movieString = `<p>${movies[movieIndex].title} is a ${movies[movieIndex].ageRating} rated ${movies[movieIndex].genre} film! The lead star is ${movies[movieIndex].leadStar}! You ${recommend} recommend this film!<button class="close">X</button></p>`
    $(".movieInfo").eq(movieIndex).html(movieString);
    
    $(".movieInfo").eq(movieIndex).find(".close").on("click", () => {
        setTimeout(function () {
            $(".movieInfo").eq(movieIndex).html("");
        }, 500);
    });
}

const updateMovie = (movieIndex) => {
    console.log(`Updating Information for ${movies[movieIndex].title}`);
    let updateString = `<p><input type="text" id="movieTitle" name="movieTitle" value="${movies[movieIndex].title}" maxlength="15" size="15"/>
    is a <input type="text" id="movieRating" name="movieRating" value="${movies[movieIndex].ageRating}" maxlength="5" size="5"/> rated 
    <input type="text" id="movieGenre" name="movieGenre" value="${movies[movieIndex].genre}" maxlength="10" size="10"/> film! The lead star is 
    <input type="text" id="movieStar" name="movieStar" value="${movies[movieIndex].leadStar}" maxlength="15" size="15"/>! 
    You <input type="text" id="movieRec" name="movieRec" value="${movies[movieIndex].recommend}" maxlength="5" size="5"/>(Please type in "true" or "false") recommend this film!</p>
    <button class = "save">Save</button>
    `
    $(".movieInfo").eq(movieIndex).html(updateString);
    $(".movieInfo").append();

    $(".movieInfo").eq(movieIndex).find(".save").on("click", () => {
        movies[movieIndex].title = $("#movieTitle").val();
        movies[movieIndex].ageRating = $("#movieRating").val();
        movies[movieIndex].genre = $("#movieGenre").val();
        movies[movieIndex].leadStar = $("#movieStar").val();
        if($("#movieRec").val() == "true")
            movies[movieIndex].recommend = true;
        else
            movies[movieIndex].recommend = false;
    
        setTimeout(function () {
            $(".movieInfo").eq(movieIndex).html("");
            createMovies();
        }, 500);
    });
}

const removeMovie = (movieIndex) => {
    console.log(`Deleting movie ${movies[movieIndex].title}`);
    let title = movies[movieIndex].title;
    $(".card").eq(movieIndex).remove();
    movies.splice(movieIndex, 1);
    createMovies();
    $(".textBox").eq(1).append(`<p class="statusUpdate">Movie ${title} Succesfully Removed!</p>`);
    setTimeout(function () {
        $(".statusUpdate").remove()
    }, 2000);
}

$(document).ready(createMovies);