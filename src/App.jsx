import React from 'react'
import {Route, Routes, useLocation} from 'react-router-dom'
import Home from './components/Home'
import HorizontalCards from './sider/HorizontalCards'
import Details from './components/Details'
import Popular from './components/Popular'
import Movie from './components/Movie'
import Person from './components/Person'
import TVshows from './components/TVshows'
import Moviedetails from './components/Moviedetails'
import Persondetails from './components/Persondetails'
import Tvdetails from './components/Tvdetails'
import Trailer from './components/Trailer'
import Notfound from './components/Notfound'

function App() {
  const {pathname,search} =  useLocation()
  console.log(pathname,search)
  return (
   
    <div className='w-screen h-screen bg-[#1F1E24]'>
      


      <Routes>
        <Route
         path='/' element= {<Home/>}>
        </Route>

       <Route path='/trending' element = {<Details/>} />  
       <Route path='/popular' element = {<Popular/>} />
       <Route path='/movie' element = {<Movie/>}/>
           
       
       <Route path='/movie/details/:id' element = {<Moviedetails/>} >
         <Route path='/movie/details/:id/trailer' element = {<Trailer/>}/>
       </Route>
       

       <Route path='/person' element = {<Person/> }/>
       <Route path='/person/details/:id' element = {<Persondetails/> } />

       <Route path='/tv' element = {<TVshows/> }/>
       <Route path='/tv/details/:id' element = {<Tvdetails/> }>
          <Route path='/tv/details/:id/trailer' element = {<Trailer/>}/>
       </Route>
       <Route path="*" element={<Notfound />} />

      </Routes>

    </div>
  )
}

export default App