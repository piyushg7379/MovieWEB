import React from 'react'
import {Link, useLocation, useParams} from 'react-router-dom'

function Header({d}) {
  const {pathname} = useLocation();
  console.log(d)
  const {id} =useParams();
  return (
   
    <div style={{
      background : `linear-gradient(rgba(0,0,0,0.5) ,
      rgba(0,0,0,0.9),rgba(0,0,0,0.7)) ,
      url(https://image.tmdb.org/t/p/original/${ d.backdrop_path || d.profile_path})`,
      backgroundPosition : 'center 5%' ,
      backgroundSize : 'cover',
      objectFit : 'cover',
      backgroundRepeat : 'no-repeat'
      
       }} 
    
    className='h-[70vh] w-full flex flex-col justify-end items-start p-[3%]  '>
      <h1 className='text-white text-5xl font-black mb-5'>{d.original_title || d.original_name 
            || d.name || d.title
            }</h1>
            
      
     <p className='text-zinc-300 w-1/2 mb-3'>{d.overview.slice(0,150)}....
     <Link to={`${d.media_type}/details/${d.id}`} className='text-sky-300'>more</Link>
     
     </p> 

     <p>
      <i className=" text-amber-400 ri-megaphone-fill"></i>
     <span className='text-white mr-4'> {d.release_date || <span>no Information</span>}</span>
      <i className=" text-amber-400 ri-album-fill mr-1"></i>
      <span className='text-white'>{d.media_type.toUpperCase()}</span>
     </p>
     <Link to={`/${d.media_type}/details/${d.id}/trailer`} className='bg-[#2555CD] px-3 py-2 text-white rounded mt-3'>View Trailer</Link>
    </div>
  )
}

export default Header