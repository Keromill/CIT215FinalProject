/** @format */
const movies = [
    {
        title: "Megamind",
        genre: "Action",
        ageRating: "PG",
        leadStar: "Will Ferrell",
        recommend: true,
    },

    {
        title: "Meet The Robinsons",
        genre: "Comedy",
        ageRating: "G",
        leadStar: "Jordan Fry",
        recommend: true,
    },

    {
        title: "Red One",
        genre: "Action",
        ageRating: "PG-13",
        leadStar: `Dwayne "The Rock" Johnson`,
        recommend: false,
    },

    {
        title: "The Perks Of Being a Wallflower",
        genre: "Romance",
        ageRating: "PG-13",
        leadStar: `Emma Watson`,
        recommend: true,
    },
]

const getMovieList = () => {
    return movies;
}