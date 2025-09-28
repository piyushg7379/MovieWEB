import React from 'react'
import { Link } from 'react-router-dom'
import image from '/image.webp'

function Cards({data ,title }) {
    console.log(data);
  return (
    <>
    <div  className=' gap-10  flex  justify-center  items-start w-[100%] flex-wrap bg-[#1F1E24]  '>
            {data.map((c,i) =><Link to={`/${data.media_type || title }/details/${c.id}`} key={i}
             className=' w-[19%] h-[55vh]  rounded-md  '>

               <img  className=' shadow-[8px_17px_38px_5px_rgba(0,0,0,.5)]
                 h-[50vh]  w-[100%] object-cover '
                src={c.backdrop_path || c.profile_path ? `https://image.tmdb.org/t/p/original/${c.backdrop_path || c.profile_path}` : image} 
                alt="" />
            <div className=' p-2'>
              <h1 
              className='text-white font-bold  '>{c.title || c.name || c.original_name || c.original_title }</h1>

           
           
              
            </div>
           
           
        </Link>)}
        </div>
    </>
  )
}

export default Cards