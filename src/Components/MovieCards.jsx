import React from 'react'

const MovieCard = ({movie:{title,vote_average,poster_path,release_date,original_language}}) => {
  return (
    <div className='movie-card'>
       
       <img src={poster_path ?  `https://image.tmdb.org/t/p/w500/${poster_path}` :"./no-movie.jpeg"  }
  alt="Movie poster"
/>
<h4 className='text-center mb-3 movie-title title'>{title}</h4>
    </div>
  )
}

export default MovieCard
