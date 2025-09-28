import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';

import Loading from '../utils/Loading';
import HorizontalCards from '../sider/HorizontalCards';
import { asyncloadtv, removetv } from '../actions/TvAction';
import Notfound from './Notfound';

function Tvdetails() {
  const {pathname} =  useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {id} = useParams()
  const {info} =  useSelector((state) => state.tv)
  console.log(info);

  useEffect(()=>{
    dispatch(asyncloadtv(id)) 

    return () =>{
      dispatch(removetv())
    }
  },[id])
  return info  ?  (
    <div style={{
      background : `linear-gradient(rgba(0,0,0,0.5) ,
      rgba(0,0,0,0.9),rgba(0,0,0,0.7)) ,
      url(https://image.tmdb.org/t/p/original/${  info.detail.backdrop_path || info.detail.poster_path})` ,
      backgroundPosition : 'center ' ,
      backgroundSize : 'cover',
      backgroundRepeat : 'no-repeat',
      
       }} 
    className='h-[180vh] w-screen px-[10%] relative  '>
      <nav className='space-x-7 text-zinc-200 w-full h-[10vh] flex items-center  '>
        <Link onClick={()=>navigate(-1)} >
          <i className="ri-arrow-left-line text-md hover:text-[#6556CD]"></i>
        </Link>
        <a target='_blank' href={`${info.detail.homepage}`}>
          <i className="ri-external-link-fill"></i>
        </a>
        <a target='_blank' href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`} ><i className="ri-earth-fill"></i></a>
        <a target='_blank' href={`https://www.imdb.com/title/${info.externalid.imdb_id}/`}>imdb</a>

      </nav>

      <div className='w-full flex gap-x-8  '>
        <img  className=' shadow-[8px_17px_38px_5px_rgba(0,0,0,.5)]
                 h-[50vh]   w-[35vh] object-cover '
                src={ `https://image.tmdb.org/t/p/original/${info.detail.poster_path || info.detail.profile_path}` } 
        
        alt="" />

        <div className='flex flex-col gap-y-3'>
          <h1 className='text-white text-5xl font-black '>
          {info.detail.title || info.detail.name || info.detail.original_name || info.detail.original_title}
          <small className='text-lg text-zinc-200 font-bold'>({info.detail.first_air_date.split("-")[0]})</small>
          </h1>

              <div className='flex items-center gap-x-3 text-zinc-100'>
             <div className='w-[4vw] h-[4vw] bg-orange-300 rounded-full flex items-center justify-center ring-transparent'>
              <span className='text-white font-semibold'>{info.detail.vote_average}</span>
             </div>
             <h1>{info.detail.release_date}</h1>
              <h1>{info.detail.genres.map((c ,i)=>(
                 <span key={i} className='ml-3 text-blue-400'>{c.name}</span>
              ))}</h1>
              <span className='text-blue-700'>{info.detail.runtime || info.detail.episode_run_time[0]} mins</span>

          </div>

          <h1 className='text-xl text-zinc-200 italic'>
            {info.detail.tagline}
          </h1>

          <h1 className='text-white text-2xl font-semibold'>Overview</h1>
          <p className='text-white text-sm '>{info.detail.overview}</p>
          <div className='flex gap-x-3'>
            <h1 className='text-white'>Available language :</h1>
           <p className='text-white flex gap-x-3 '>{info.detail.spoken_languages.map((c ,i)=>(
            <span key={i}>{c.name}</span>
          ))}</p>
          </div>

          <Link to={`${pathname}/trailer`}  
          className='text-white w-[10vw] py-3 px-2 rounded-md text-center bg-[#6556CD]'
          >View Trailer</Link>
         
        </div>
       
        

      </div>

      <div>
          <div className='flex-col flex gap-5 mt-[3vw]' >
            {info.watchproviders && info.watchproviders.buy && (
              <div className='flex text-white gap-x-10 items-center '>
                <h1>Available to Buy</h1> 
                {info.watchproviders.buy.map((c)=>(
                  <img className='w-[3vw] h-[3vw] object-cover rounded-md' title={c.provider_name}
                   src={ `https://image.tmdb.org/t/p/original/${c.logo_path}` }  alt="" />
                ))}
              </div>
            )}  

            {info.watchproviders && info.watchproviders.flatrate && (
              <div className='flex text-white gap-x-10 items-center'>
                <h1>Available to Platform</h1> 
                {info.watchproviders.flatrate.map((c,i)=>(
                  <img key={i} className='w-[3vw] h-[3vw] object-cover  rounded-md' title={c.provider_name}
                   src={ `https://image.tmdb.org/t/p/original/${c.logo_path}` }  alt="" />
                ))}
              </div>
            )}  

            {info.watchproviders && info.watchproviders.rent && (
              <div className='flex text-white gap-x-10 items-center'>
                <h1>Available to rent</h1> 
                {info.watchproviders.rent.map((c)=>(
                  <img className='w-[3vw] h-[3vw] object-cover rounded-md' title={c.provider_name}
                  src={ `https://image.tmdb.org/t/p/original/${c.logo_path}` }  alt="" />
                ))}
              </div>
            )}  
          </div>
      </div>
      <hr className='text-zinc-500 mb-5 mt-5 ' />

      {/* seasons */}
      <h1 className='text-3xl font-bold text-white mb-5'>Seasons</h1>
      {info.detail.seasons ? <div className='  flex  w-[100%]  h-[40vh] overflow-y-hidden mb-5 gap-x-5'>

        {  info.detail.seasons.map((c,i)=>
          <Link key={i} className=' h-[40vh] min-w-[15%]  bg-zinc-900 '>
          <img className=' h-[90%] object-cover w-[100%] ' src={ `https://image.tmdb.org/t/p/original/${c.poster_path}`}  alt="" />
           <h1 className='text-white'>{c.name}</h1>
           </Link>
            
        ) }
               

      </div> : <Notfound/>}
      

      {/* Recommadation and similar staffs */}
       <h1 className='text-3xl font-bold text-white'>Recommended & Similar</h1>
      <HorizontalCards data={info.recommendations }/>

      <Outlet/>

      
      

      

    </div>
  ) : <Loading/>
}

export default Tvdetails