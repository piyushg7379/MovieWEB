import axios from '../utils/Axios';
import React, { useEffect, useState } from 'react'
import { Await, Link, useNavigate } from 'react-router-dom';
import { Topnav } from '../sider/Topnav';
import Dropdown from '../sider/Dropdown';
import InfiniteScroll from 'react-infinite-scroll-component';
import Loading from '../utils/Loading';
import Cards from './Cards';

const Movie = () => {

  const navigate =  useNavigate();
    const [movie, setmovie] = useState([]);
    const [page, setpage] = useState(1);
    const [hasMore, sethasMore] = useState(true);
    const [category, setcategory] = useState("now_playing");

    const getmovie = async () =>{
        try {
            const {data} = await axios.get(`/movie/${category}?page=${page}`)
            // setmovie(data.results);
           if(data.results.length > 0){
            setmovie((prev)=>[...prev,...data.results]);
            setpage(page+1);
           }else{
              sethasMore(false);
           }
            
        } catch (error) {
            console.log("error", error);
        }

    }

    

    const refreshHandle = ()=>{
      if(movie.length == 0){
        getmovie();
        
      }else{
        setpage(1);
        setmovie([]);
        getmovie();
      }
    }

    useEffect(()=>{
       refreshHandle();
    },[category])
  return (
    <div className='  bg-[#1F1E24] pt-5 w-screen h-screen '>
      <div className=' text-white flex items-center justify-center font-semibold mb-10 pl-[5%] pr-[1%]'>
          <div className='flex  gap-2 '>
            <i onClick={()=>navigate(-1)} className="text-2xl hover:text-[#6556CD] ri-arrow-left-line"></i>
          <h1 className='text-2xl mr-8' >Movie
            <small className='text-xs ml-1 text-zinc-600'>{category}</small>
          </h1>
          </div>
          <Topnav/>
          <Dropdown 
            title= "category"
            options={[ "now_playing" , "popular" , "top_rated" , "upcoming" ]}
            func = {(e)=>setcategory(e.target.value)}

          />

        </div>

        <InfiniteScroll
        dataLength={movie.length}
        next={getmovie}
        hasMore ={hasMore}
        loader ={<Loading/>}
        >

        <Cards data={movie} title = "movie" />
        </InfiniteScroll>
        
        
        </div>
  )
}

export default Movie