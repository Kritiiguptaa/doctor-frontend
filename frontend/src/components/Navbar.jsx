import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

  const navigate = useNavigate()

  const [showMenu, setShowMenu] = useState(false)
  const { token, setToken, userData } = useContext(AppContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken(false)
    navigate('/login')
  }

  return (
    <div className='flex items-center justify-between py-5 mb-10 bg-white/70 backdrop-blur-xl border-b-2 border-primary-light sticky top-0 z-50 px-6 rounded-b-3xl shadow-lg'>
      <img onClick={() => navigate('/')} className='w-40 cursor-pointer transition-all hover:scale-110 drop-shadow-md' src={assets.screenshot} alt="" />
      <ul className='md:flex items-center gap-2 font-semibold hidden'>
        <NavLink to='/' >
          <li className='px-5 py-2 text-text-secondary hover:text-primary hover:bg-primary-light rounded-full transition-all'>HOME</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to='/doctors' >
          <li className='px-5 py-2 text-text-secondary hover:text-primary hover:bg-primary-light rounded-full transition-all'>DOCTORS</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to='/about' >
          <li className='px-5 py-2 text-text-secondary hover:text-primary hover:bg-primary-light rounded-full transition-all'>ABOUT</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to='/contact' >
          <li className='px-5 py-2 text-text-secondary hover:text-primary hover:bg-primary-light rounded-full transition-all'>CONTACT</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        
      </ul>

      <div className='flex items-center gap-4 '>
        {
          token && userData
            ? <div className='flex items-center gap-3 cursor-pointer group relative bg-primary-light px-4 py-2 rounded-full'>
              <img className='w-10 h-10 rounded-full object-cover ring-2 ring-primary' src={userData.image} alt="" />
              <img className='w-3' src={assets.dropdown_icon} alt="" />
              <div className='absolute top-0 right-0 pt-20 text-sm font-medium z-20 hidden group-hover:block animate-scale-in'>
                <div className='min-w-56 bg-white rounded-3xl shadow-2xl border-2 border-primary-light overflow-hidden'>
                  <p onClick={() => navigate('/my-profile')} className='px-6 py-4 hover:bg-gradient-to-r hover:from-primary-light hover:to-accent-light cursor-pointer transition-all'>👤 My Profile</p>
                  <p onClick={() => navigate('/my-appointments')} className='px-6 py-4 hover:bg-gradient-to-r hover:from-primary-light hover:to-accent-light cursor-pointer transition-all'>📅 My Appointments</p>
                  <p onClick={logout} className='px-6 py-4 hover:bg-red-50 text-red-600 cursor-pointer transition-all border-t-2 border-primary-light'>🚪 Logout</p>
                </div>
              </div>
            </div>
            : <button onClick={() => navigate('/login')} className='btn-primary hidden md:block'>Join Now ✨</button>
        }
        <img onClick={() => setShowMenu(true)} className='w-7 md:hidden cursor-pointer' src={assets.menu_icon} alt="" />

        {/* ---- Mobile Menu ---- */}
        <div className={`md:hidden ${showMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
          <div className='flex items-center justify-between px-5 py-6'>
            <img src={assets.logo} className='w-36' alt="" />
            <img onClick={() => setShowMenu(false)} src={assets.cross_icon} className='w-7' alt="" />
          </div>
          <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
            <NavLink onClick={() => setShowMenu(false)} to='/'><p className='px-4 py-2 rounded full inline-block'>HOME</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors' ><p className='px-4 py-2 rounded full inline-block'>ALL DOCTORS</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about' ><p className='px-4 py-2 rounded full inline-block'>ABOUT</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact' ><p className='px-4 py-2 rounded full inline-block'>CONTACT</p></NavLink>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navbar