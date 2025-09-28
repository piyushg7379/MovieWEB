import axios from '../utils/Axios';
import React, { useEffect, useState } from 'react'
import Loading from '../utils/Loading';
import { Topnav } from '../sider/Topnav';
import { useNavigate } from 'react-router-dom';
import Dropdown from '../sider/Dropdown';
import InfiniteScroll from 'react-infinite-scroll-component';
import Cards from './Cards';

function Popular() {

    const navigate = useNavigate()

    const [popular, setpopular] = useState([]);
    const [category, setcategory] = useState("tv");
    const [hasMore, sethasMore] = useState(true);
    const [page, setpage] = useState(1);

     const getpopular = async ()=> {
    try {
      const {data}= await axios.get(`/${category}/popular?page=${page}`);
      // setpopular(data.results)
      if(data.results.length > 0){
        setpopular((prev) => [...prev,...data.results])
        setpage(page +1);
      }else{
        sethasMore(false)
      }
      
    } catch (error) {
      console.log("error:",error )
      
    }
  }

  const refreshHandler = ()=>{
      if(popular.length === 0){
        getpopular();
      }else{
        setpage(1);
        setpopular([]);
        getpopular();
      }
  }

  useEffect(()=>{
      refreshHandler()
    },[category]);

  return popular ?  (
    <div className='  bg-[#1F1E24] pt-5 w-screen h-screen '>  
        
        <div className=' text-white flex items-center justify-center font-semibold mb-10 pl-[5%] pr-[1%]'>
          <div className='flex  gap-2 '>
            <i onClick={()=>navigate(-1)} className="text-2xl hover:text-[#6556CD] ri-arrow-left-line"></i>
          <h1 className='text-2xl mr-8' >Popular
            <small className='text-xs ml-1 text-zinc-600'>{category}</small>
          </h1>
          </div>
          <Topnav/>
          <Dropdown 
            title= "category"
            options={["movie" , "tv" ]}
            func = {(e)=>setcategory(e.target.value)}

          />

        </div>

        <InfiniteScroll
        dataLength={popular.length}
        next={getpopular}
        hasMore ={hasMore}
        loader ={<Loading/>}
        >

        <Cards data= {popular} title="movie" />
        </InfiniteScroll>
         

        
    </div>
  ) : (
    <Loading/>
  );
}

export default Popular