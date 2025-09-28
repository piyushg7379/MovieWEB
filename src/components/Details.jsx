import axios from '../utils/Axios';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Topnav } from '../sider/Topnav';
import Loading from '../utils/Loading';
import Dropdown from '../sider/Dropdown';
import InfiniteScroll from 'react-infinite-scroll-component';
import Cards from './Cards';

function Details() {
  // const {id}  = useParams()
  const navigate =  useNavigate();

  const [details, setdetails] = useState([]);
  const [category, setcategory] = useState("all");
  const [duration, setduration] = useState("day");
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);

  const getdetails = async ()=> {
    try {
      const {data}= await axios.get(`/trending/${category}/${duration}?page=${page}`);
      // console.log(data)
      // setdetails(data.results)
      if(data.results.length > 0){
        setdetails((prevState) => [ ...prevState , ...data.results]);
        setpage(page +1);

      }else{
        sethasMore(false);
      }
      
    } catch (error) {
      console.log("error:",error )
      
    }
  };
  // console.log(details)

  const refershHandler = ()=>{
    if(details.length === 0){
      getdetails();
      

    }else{
      setpage(1);
      setdetails([]);
      getdetails();
    }
  }


  useEffect(()=>{
    refershHandler()
  },[category,duration])

    
   
  return details ? (
    <div className=' bg-[#1F1E24]   p-[1%] w-screen min-h-screen '>
        
        <div className=' text-white flex items-center justify-start  font-semibold mb-10 ml-[3%] '>
          <div className='flex  gap-2   '>
            <i onClick={()=>navigate(-1)} className="text-2xl hover:text-[#6556CD] ri-arrow-left-line ml-2 "></i>
          <h1 className='text-2xl mr-5 ' >Trending
            <small className='text-xs ml-1 text-zinc-600'>{category}</small>
          </h1>
          </div>
          <Topnav/>
          <Dropdown 
            title= "category"
            options={["movie" , "tv" , "all"]}
            func = {(e)=>setcategory(e.target.value)}

          />
           <div className='w-4'></div>
          <Dropdown 
            title= "duration"
            options={["week" , "day"]}
            func =  {(e)=>setduration(e.target.value)}
          />
        </div>

        <InfiniteScroll
        dataLength={details.length}
        next={getdetails}
        hasMore ={hasMore}
        loader ={<Loading/>}
        >

        

        <Cards data = {details} title = 'tv' />
        </InfiniteScroll>
         

        
    </div>
  ) : (
    <Loading/>
  );
}

export default Details