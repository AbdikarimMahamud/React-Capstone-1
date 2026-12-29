import React from 'react'

export default function Search({searchTerm,setSearchTerm}){

  return(
    <>
   <div className="search flex items-center justify-center">
  <img src="./search.png" className="w-6 h-6" />
  <input type="text" placeholder="Search for your favourite movies"
 
   onChange={(event)=>setSearchTerm(event.target.value)}
  
  />

</div>
  <p>{searchTerm}</p>
  </>
  )
}