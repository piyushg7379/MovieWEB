import React from 'react'
import ReactPlayer from 'react-player'
import { useSelector } from 'react-redux'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Notfound from './Notfound';

function Trailer() {
    const Navigate = useNavigate()
    const {pathname} =  useLocation();
    const category = pathname.includes("movie") ? "movie" : "tv";
    const yt =  useSelector((state) => state[category].info.videos);
    
    console.log(pathname , yt);
    
  return  (
    <div className='text-white absolute flex justify-center items-center bg-[rgba(0,0,0,.9)] w-screen top-0 left-0 h-screen'>
      
       { yt && yt.key ? <ReactPlayer  height={700} width={1400} controls
        src={`https://www.youtube.com/watch?v=${yt.key}`} />  : (<Notfound/>)}
        
        <Link onClick={()=>Navigate(-1)} >
          <i className="ri-close-large-line absolute right-[3%] top-[5%] text-2xl text-white  hover:text-[#6556CD]"></i>
         </Link>
        
    </div>
  ) 
}

export default Trailer