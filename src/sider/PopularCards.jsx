import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function PopularCards({data,title , title1}) {
  const {pathname} = useLocation();
  console.log(data)
  return (
    <div className='w-full mb-4 '>
        <div>
            <h1 className='text-2xl font-bold text-zinc-300 ml-3 mt-4'>Popular</h1>
        </div>
        

        <div className=' gap-3 p-4 flex w-[100%] h-[40vh] overflow-y-hidden '>
            {data.map((c,i) =><Link to={`/${title1 || title}/details/${c.id}`} key={i} className=' h-[40vh] min-w-[15%]  bg-zinc-900 '>

               <img className=' h-[50%] object-cover '
                src={c.backdrop_path || c.profile_path ? `https://image.tmdb.org/t/p/original/${c.backdrop_path || c.profile_path}` : ""} 
                alt="" />
            <div className='h-[50%] p-2'>
              <h1 className='text-white font-bold  '>{c.title || c.name || c.original_name || c.original_title }</h1>

           

             <p className='text-zinc-500  text-sm '>{c.overview.slice(0,50)}....
             <small className='text-zinc-300'>more</small>
     
              </p> 
            </div>
           
           
        </Link>)}
        </div>
         

        
    </div>
  )
}

export default PopularCards