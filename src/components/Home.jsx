import React, { useEffect, useState } from 'react'
import SideBar from '../sider/SideBar';
import { Topnav } from '../sider/Topnav';
import Header from '../sider/Header';
import axios from '../utils/Axios';
import HorizontalCards from '../sider/HorizontalCards';
import Dropdown from '../sider/Dropdown';
import PopularCards from '../sider/PopularCards';
import PersonCards from '../sider/PersonCards';
import TVshowCards from '../sider/TVshowCards';
import ContactAbt from '../sider/ContactAbt';
import Loading from '../utils/Loading';




const Home = () => {

  const [mainpage, setmainpage] = useState(null);
  const [carddata, setcarddata] = useState(null);
  const [category, setcategory] = useState("all");
  const [popular, setpopular] = useState(null);
  const [person, setperson] = useState(null);
  const [TVcards, setTVcards] = useState(null);
  
   
  const getmainpage = async ()=> {
    try {
      const {data}= await axios.get(`/trending/all/day`);
      // setmainpage(data.results)
      const randomdata = data.results[(Math.random() * data.results.length).toFixed()]

      setmainpage(randomdata)
      
      
    } catch (error) {
      console.log("error:",error )
      
    }
  };


    const getCardData = async ()=> {
    try {
      const {data}= await axios.get(`/trending/${category}/day`);
      setcarddata(data.results)
      

      
    } catch (error) {
      console.log("error:",error )
      
    }
  };

  const getpopularcards = async ()=> {
    try {
      const {data}= await axios.get(`/movie/popular`);
      setpopular(data.results)
      
    } catch (error) {
      console.log("error:",error )
      
    }
  };

    const getpersonCards = async ()=> {
    try {
      const {data}= await axios.get(`/person/popular`);
      setperson(data.results)
      
    } catch (error) {
      console.log("error:",error )
      
    }
  };

  
    const getTVcards = async ()=> {
    try {
      const {data}= await axios.get(`tv/top_rated`);
      console.log(data)
      setTVcards(data.results)
      
    } catch (error) {
      console.log("error:",error )
      
    }
  };
  console.log(TVcards)


  useEffect(()=>{
    getCardData();
    !mainpage && getmainpage();
    !popular &&  getpopularcards();
    !person && getpersonCards();
    !TVcards && getTVcards();
    
     
  },[category]);

 




    document.title = "SCDB | Homepage ";

  if (!mainpage || !carddata || !popular || !person || !TVcards   ){
    return <h1 className="text-white text-3xl"><Loading/></h1>;
  }   
  return  (
    <>
    <div className='flex '>
        <SideBar/>
        <div className='w-[80%] h-screen overflow-hidden overflow-y-auto  '>
          <Topnav/>
          <Header d = {mainpage} />

             <div className='flex justify-between'><h1 className='text-2xl font-bold text-zinc-400 ml-3 mt-4'>Trending</h1>
            <Dropdown title = "filter" options = {["tv" ,"movie" , "all "]} func = {(e)=>setcategory(e.target.value)} />
             </div>

          <HorizontalCards data = {carddata} />
          <PopularCards data = {popular} title = 'movie' title1 = 'tv' />
          <PersonCards data = {person} title='person' />

          <TVshowCards data= {TVcards} title = 'tv' />
          <ContactAbt/>
          
        </div>
        
    </div>

    </>
  )
 
}


export default Home