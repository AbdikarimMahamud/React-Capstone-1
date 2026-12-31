
import React from 'react';
import './App.css'

import Search from './Components/Search';
import MovieCard from './Components/MovieCards';
import { useDebounce } from 'react-use';
import { Link,Routes,Route } from 'react-router';
import updateSearch from './appwrite';

 const Base_API_URL="https://api.themoviedb.org/3/"
  const API_KEY=import.meta.env.VITE_TMDB_API_KEY
  const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`
  }
}

function App() {
  const [searchTerm,setSearchTerm]=React.useState("")
  const [errorMessage,setErrorMessage]=React.useState(null)
  const [isLoading,setIsLoading]=React.useState(false)
  const [movieList,setMovieList]=React.useState([])
  const [debouncedSearchTerm,setDebouncedSearchTerm]=React.useState('')

  useDebounce(()=>
      setDebouncedSearchTerm(searchTerm),600,
  [searchTerm])

 

const fetchData = async (query='') => {
  setIsLoading(true)
  try {
    const endpoint = query
  ? `${Base_API_URL}/search/movie?query=${encodeURIComponent(query)}`
  : `${Base_API_URL}/discover/movie?sort_by=popularity.desc`;

    const response = await fetch(endpoint, API_OPTIONS);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
     if(data.response===false){
      setErrorMessage(data.error)
     }
    
     console.log( data);
     setMovieList(data.results)

    updateSearch()

  }
  
  catch (error) {
    console.log(`Error fetching data: ${error.message}`);
    setErrorMessage(error.message);
  }

  finally{
     setIsLoading(false)
  }
};

React.useEffect(()=>{
  fetchData(debouncedSearchTerm)
},[debouncedSearchTerm])

  return (

    <>
    <main>
      <div className="pattern"></div>
      <div className="wrapper">
        <header className='w-screen'>
               <Link to="/">
  <img className="w-[12rem]" src="/hero.webp" alt="Streamify" />
</Link>
          <h1 className='text-[2.2rem] text-center max-w-svw w-[30rem] '>Stream a wide library of <span className='text-gradient'>movies</span> and <span className='text-redd'>tv-shows</span> at <span className='reflex'>your</span> disposal</h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        </header>
<section className="all-movies mt-8">
  {isLoading ? (
    <h1 className="text-white text-center">Loading</h1>
  ) : errorMessage ? (
    <p className="text-amber-50">{errorMessage}</p>
  ) : (
    <ul>
      {movieList.map(movie => (
        <li key={movie.id} className="text-white">
         <MovieCard key={movie.id} movie={movie}/>
        </li>
      ))}
    </ul>
  )}
</section>

       
      </div>
    </main>
    </>
  )
}

export default App
