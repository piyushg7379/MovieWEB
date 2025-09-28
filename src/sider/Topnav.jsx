import axios from '../utils/Axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import image from '/image.webp'
import image1 from '/image1.webp'

export const Topnav = () => {

  const [query, setquery] = useState("");
  const [searches, setsearches] = useState([]);

  const getSearch = async ()=> {
    try {
      const {data}= await axios.get(`/search/multi?query=${query}`);
      setsearches(data.results)
      
    } catch (error) {
      console.log("error:",error )
      
    }
  };

  // console.log(searches)

  useEffect(()=>{
    getSearch();
  },[query]);

  // console.log(query)
  return (
    <div className='relative w-[80%] h-[10vh] flex justify-start items-center mx-auto'>
        <i className=" text-2xl text-zinc-300 ri-search-line"></i>
        <input
         onChange={(e)=>setquery((e.target.value))} value={query} type="text"
         className='text-white w-[50%] px-5  font-semibold mx-5 p-3 border-[0.5px] border-zinc-700 rounded-full outline-none bg-transparent
           invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500'
          placeholder='search' />

          {query.length>0 ?
           <i 
           onClick={()=>setquery("")} className=" text-2xl text-zinc-300 ri-close-large-line right-0">
            
           </i> : " "}
        

        <div className=' w-[50%] max-h-[65vh] bg-[#2c2c2c] absolute top-[100%] left-[4%] overflow-auto rounded-md flex-col flex'>
          {searches.map((s,i)=>(<Link to={`/${s.media_type}/details/${s.id}`} key={i} 
          className='flex justify-start  p-8 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-700  duration-300  border-b-1   border-zinc-100'>
          <img className='w-[10vh] h-[10vh] object-cover rounded mr-5'
            src={s.backdrop_path || s.profile_path ? `https://image.tmdb.org/t/p/original/${s.backdrop_path || s.profile_path}` : image} alt="" />
          <span 
          className='font-semibold mt-5 text-white '>
            {s.original_title || s.original_name 
            || s.name || s.title
            }
          </span>
          </Link>))}
          

          


          

          
        </div>
    </div>
  )
}
