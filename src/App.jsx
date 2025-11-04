import data from "./data"
import Movie from "./components/Movie"

 export default function App() {
  const movieElements = data.map (movie =>(
   <Movie
   key = { movie.id}
   {...movie}
     />

  )) 
  

  return (
   <main className="movies-container">
            {movieElements}
        </main>
  )
}


