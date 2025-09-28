import React from 'react'
import { Link, useParams } from 'react-router-dom'

const SideBar = () => {
  
  return (
    <div className='w-[20%] h-screen  border-r-2 border-zinc-500 p-10'>
        <h1 className='text-[20px] font-bold '>
            <i  className="text-[#2555CD] ri-tv-fill mr-2"></i>
           <span className='text-white'>SCSDB.</span>
        </h1>

        <nav className='flex flex-col text-zinc-400 gap-1  '>
            <h1 className=' text-white mt-8 mb-5 font-semibold text-1xl'>New Feeds</h1>

            <Link to={`/trending`} className='hover:bg-[#5565BC] p-5  hover:text-white hover:rounded-md duration-300'>
            <i className="mr-2 ri-fire-fill"></i>
            Trending
            </Link>
            <Link to={`/popular`} className='hover:bg-[#5565BC] p-5  hover:text-white hover:rounded-md duration-300'>
            <i className="mr-2 ri-bard-fill"></i>
            Popular
            </Link>
            <Link to={`/movie`} className='hover:bg-[#5565BC] p-5  hover:text-white hover:rounded-md duration-300'>
            <i className="mr-2 ri-movie-fill"></i>
            Movies
            </Link>
            <Link to={`/person`} className='hover:bg-[#5565BC] p-5  hover:text-white hover:rounded-md duration-300'>
            <i className="mr-2 ri-user-smile-line"></i>
            People
            </Link>
            <Link to={`/tv`} className='hover:bg-[#5565BC] p-5  hover:text-white hover:rounded-md duration-300'>
            <i className="mr-2 ri-tv-2-line"></i>
            Tv Shows</Link>
        </nav>
        <hr className='border-none bg-zinc-300 h-[1px]'/>

        <nav className='flex flex-col text-zinc-400 gap-1  '>
            <h1 className=' text-white mt-7 font-semibold text-1xl'>Website Information</h1>

            <Link className='hover:bg-[#5565BC] p-5  hover:text-white hover:rounded-md duration-300'>
            <i className="mr-2 ri-phone-fill"></i>
            Contact
            </Link>
            <Link className='hover:bg-[#5565BC] p-5  hover:text-white hover:rounded-md duration-300'>
            <i className=" mr-2 ri-account-circle-fill"></i>
            About
            </Link>
            
        </nav>

    </div>
  )
}

export default SideBar