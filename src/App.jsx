import React from 'react'
import NavBar from './components/NavBar'
import AppRoutes from './routes/AppRoutes'
import VerticalNavbar from './components/VerticalNavbar'
const App = () => {
  return (
    <div className='flex '>
      <NavBar/>
      <div className='flex flex-col flex-1'>
      <VerticalNavbar/>
      <AppRoutes/>
      </div>
    </div>
  )
}

export default App