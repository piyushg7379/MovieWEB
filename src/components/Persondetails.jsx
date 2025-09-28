import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { removeperson } from '../reducers/personSlice';
import { asyncloadperson } from '../actions/PersonAction';
import Loading from '../utils/Loading';

function Persondetails() {
  const {pathname} =  useLocation();
  console.log(pathname)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {id} = useParams()
  const {info} =  useSelector((state) => state.person)
  console.log(info);

  useEffect(()=>{
    dispatch(asyncloadperson(id)) 

    return () =>{
      dispatch(removeperson())
    }
  },[])
  return info ?  (
    
    <div className='w-[80%] m-auto'>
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

      <div className='flex gap-x-10 '>
        <div>
          <img className=' shadow-[8px_17px_38px_5px_rgba(0,0,0,.5)]
                 h-[80vh]   w-[60vh] object-cover '
                 src={ `https://image.tmdb.org/t/p/original/${ info.detail.profile_path}` }  alt="" />
         </div>

         <div className='flex flex-col gap-y-3 w-[55%]'>
          <h1 className='text-6xl text-zinc-100 font-bold'>{info.detail.name}</h1>
          <h3 className='text-blue-400'>{info.detail.known_for_department} </h3>
          <h3 className='text-zinc-100'>DOB : {info.detail.birthday}</h3>
          <h3 className='text-zinc-100'>Place of Birth : {info.detail.place_of_birth}</h3>
           <div className='w-[4vw] h-[4vw] bg-orange-300 rounded-full flex items-center justify-center ring-transparent'>
              <span className='text-white font-semibold'>{info.detail.popularity} </span>

             </div>
             <p className='text-sm text-zinc-400'>{info.detail.biography.slice(0,1000)}</p>
             <a href={`https://www.facebook.com/${info.externalid.facebook_id}`}>
              <i className="ri-facebook-circle-fill text-2xl text-[#1877F2]"></i>
             </a>
             
         </div>
       </div>
      </div>
  ) : <Loading/>
}

export default Persondetails