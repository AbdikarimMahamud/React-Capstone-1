
import React from 'react';
import './App.css'
import Search from './Components/Search';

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

 

const fetchData=async ()=>{
  try{
 console.log("")
  }

  catch(error){
    console.error(`error fetching data:( ${error}`)
    setErrorMessage(`There was an issue fetching the data from the preferred endpoint,try errorcode ${error}`)
  }
}

  return (

    <>
    <main>
      <div className="pattern"></div>
      <div className="wrapper">
        <header>
          <img className='w-[12rem]' src="./hero.webp" alt="" />
          <h1 className='text-[2.2rem] text-center w-[32rem]'>Stream a wide library of <span className='text-gradient'>movies</span> and <span className='text-redd'>tv-shows</span> at <span className='reflex'>your</span> disposal</h1>
        </header>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      </div>
    </main>
    </>
  )
}

export default App
