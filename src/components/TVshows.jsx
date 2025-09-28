import { useNavigate } from 'react-router-dom';
import { Topnav } from '../sider/Topnav';
import axios from '../utils/Axios';
import React, { useEffect, useState } from 'react'
import Dropdown from '../sider/Dropdown';
import Loading from '../utils/Loading';
import InfiniteScroll from 'react-infinite-scroll-component';
import Cards from './Cards';

function TVshows() {
    const navigate = useNavigate();
    const [tvshows, settvshows] = useState([]);
    const [category, setcategory] = useState('airing_today');
    const [page, setpage] = useState(1);
    const [hasMore, sethasMore] = useState(true);

    const gettvshows = async ()=>{
        const {data} = await axios.get(`tv/${category}?page=${page}`);
        // settvshows(data.results);
        if(data.results.length > 0 ){
          settvshows((prev)=>[...prev,...data.results]);
          setpage(page +1);
        }else{
          sethasMore(false)
        }
        
    }
    console.log(tvshows);

    const RefreshHandle = ()=>{
      if(tvshows.length == 0){
        gettvshows();
      }else{
        setpage(1);
        settvshows([]);
        gettvshows();
      }
    }

    useEffect(()=>{
       RefreshHandle();

    },[category])
  return tvshows? (

    
    <div>
        <div className=' text-white flex items-center justify-center font-semibold mb-10 pl-[5%] pr-[1%]'>
                  <div className='flex  gap-2 '>
                    <i onClick={()=>navigate(-1)} className="text-2xl hover:text-[#6556CD] ri-arrow-left-line"></i>
                  <h1 className='text-2xl mr-8' >TvShows
                    <small className='text-xs ml-1 text-zinc-600'>{category}</small>
                  </h1>
                  </div>
                  <Topnav/>
                  <Dropdown
                    title= "category"
                    options={["airing_today" , "on_the_air" , "popular" , "top_rated" ]}
                    func = {(e)=>setcategory(e.target.value)}
        
                  />
                  
        
        </div>

        <InfiniteScroll
        dataLength={tvshows.length}
        next={gettvshows}
        hasMore ={hasMore}
        loader ={<Loading/>}
        >

        <Cards data={tvshows} title = "tv"/>
        </InfiniteScroll>
    </div>
  ) : <Loading/>
}

export default TVshows