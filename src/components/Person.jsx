import { useNavigate } from 'react-router-dom';
import axios from '../utils/Axios'
import React, { useEffect, useState } from 'react'
import { Topnav } from '../sider/Topnav';
import Loading from '../utils/Loading';
import Dropdown from '../sider/Dropdown';
import InfiniteScroll from 'react-infinite-scroll-component';
import Cards from './Cards';

function Person() {
    const navigate =  useNavigate();
    const [person, setperson] = useState([]);
    const [page, setpage] = useState(1);
    const [hasMore, sethasMore] = useState(true);
   

    const getperson = async ()=>{
        try {
            const {data} = await axios.get(`/person/popular`);
            setperson(data.results);
            if(data.results.length > 0){
            setperson((prev)=>[...prev,...data.results]);
            setpage(page+1);
           }else{
              sethasMore(false);
           }
            
            
        } catch (error) {
            console.log(error)
        }
    }
    console.log(person);

     const refreshHandle = ()=>{
      if(person.length === 0){
        getperson();
        
      }else{
        setpage(1);
        setperson([]);
        getperson();
      }
    }

    useEffect(()=>{
       refreshHandle()
    },[])
  return person ? (
    <div>
        <div className=' text-white flex items-center justify-center font-semibold mb-10 pl-[5%] pr-[1%]'>
          <div className='flex  gap-2 '>
            <i onClick={()=>navigate(-1)} className="text-2xl hover:text-[#6556CD] ri-arrow-left-line"></i>
          <h1 className='text-2xl mr-8' >Person
           
          </h1>
          </div>
          <Topnav/>
          </div>

        <InfiniteScroll
        dataLength={person.length}
        next={getperson}
        hasMore ={hasMore}
        loader ={<Loading/>}
        >

        <Cards data ={person} title = "person" />
        </InfiniteScroll>
    </div>
  ) : <Loading/>
}

export default Person