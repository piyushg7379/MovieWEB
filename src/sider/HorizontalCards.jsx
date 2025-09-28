import React from 'react'
import { Link } from 'react-router-dom'
import Dropdown from './Dropdown'
import Notfound from '../components/Notfound';
import image from '/image.webp'

const HorizontalCards = ({data}) => {
  console.log(data)
  return (data.length > 0 ) && data ? (
    
    
    <div className='w-full  '>
        
        

        <div className=' gap-4 p-4 flex w-[100%] h-[40vh] overflow-y-hidden mb-5'>
            {data.map((c,i) =>
            <Link to={`/${c.media_type}/details/${c.id}`}
             key={i} className=' h-[40vh] min-w-[15%]  bg-zinc-900 '>

               <img className=' h-[50%] w-[100%] object-cover '
                src={c.backdrop_path || c.profile_path ? `https://image.tmdb.org/t/p/original/${c.backdrop_path || c.profile_path}` : image} 
                alt="" />
            <div className='h-[50%] p-2'>
              <h1 className='text-white font-bold  '>{c.title || c.name || c.original_name || c.original_title }</h1>

           

             <p className='text-zinc-500  text-sm '>{c.overview?.slice(0,50)}....
             <small className='text-zinc-300'>more</small>
     
              </p> 
            </div>
           
           
        </Link>)}
        </div>
         

        
    </div>
  ) : <Notfound/>
}

export default HorizontalCards