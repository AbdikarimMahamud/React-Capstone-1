import React from 'react'

const MovieCard = ({movie:{title,vote_average,poster_path,release_date,original_language}}) => {
  return (
    <div className='movie-card'>
       <p className='text-center mb-3 title'>{title}</p>
       <img src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : ""}
  alt="Movie poster"
/>
    </div>
  )
}

export default MovieCard
