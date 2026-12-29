import React from 'react'

const MovieCard = ({movie:{title,vote_average,poster_path,release_date,original_language}}) => {
  return (
    <div className='movie-card'>
       
       <img src={poster_path ?  `https://image.tmdb.org/t/p/w500/${poster_path}` :"./no-movie.jpeg"  }
  alt="Movie poster"
/>
<div className="mt-4">
    <h4 className='text-center mb-3 movie-title title'>{title}</h4>
    <div className="content">
        <div className="rating">
        <img src="./star-filled.svg" alt='star-icon'/>
        {vote_average? <p>{(vote_average).toFixed(1)}</p>:"N/A"}
        </div>
        <span className='text-white'>●</span>
        <div className="lang">{original_language}</div>
        <span className='text-white'>●</span>
        <span className="year">{release_date? release_date.split("-")[0]:"N/A"}</span>
    </div>
</div>
    </div>
  )
}

export default MovieCard
