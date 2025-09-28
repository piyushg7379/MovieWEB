import React from 'react'
import { Link } from 'react-router-dom'

function PersonCards({data,title}) {
  return (
    <div className='w-full mb-5 '>
        <div>
            <h1 className='text-2xl font-bold text-zinc-300 ml-3 mt-4'>Person</h1>
        </div>
        

        <div className=' gap-3 p-4 flex w-[100%] h-[40vh] overflow-y-hidden '>
            {data.map((c,i) =><Link to={`/${title}/details/${c.id}`} key={i} className=' h-[40vh] min-w-[15%]  bg-zinc-900 '>

               <img className=' h-[65%] w-[100%] object-cover '
                src={c.backdrop_path || c.profile_path ? `https://image.tmdb.org/t/p/original/${c.backdrop_path || c.profile_path }` : 
                `https://image.tmdb.org/t/p/original/${c.known_for[0].backdrop_path }`} 
                alt="" />
            <div className='h-[50%] p-2 text-white'>
              <h1 className=' font-bold text-xl  '>{c.title || c.name || c.original_name || c.original_title }</h1>
              <p>{c.known_for_department}</p>

           

             
            </div>
           
           
        </Link>)}
        </div>
         

        
    </div>
  )
}

export default PersonCards