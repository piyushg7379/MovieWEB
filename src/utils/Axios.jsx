import axios from 'axios';


const instance = axios.create({
    baseURL : "https://api.themoviedb.org/3",

    headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMDc3MTYzNjZlZWY4YWM0YzE3ODZhNjUzN2QzMWMwMCIsIm5iZiI6MTc1MzE2NzkyMS4zODksInN1YiI6IjY4N2YzODMxZmYyNmJlYjE2MzcyZDBhNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Fj2JMwAbh2xZuCkxvxSCv98t04RBsaGl_GXAK_bfth4'
  }


});


export default instance;