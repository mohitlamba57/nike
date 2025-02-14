import React from 'react'
import { hamburger } from '../assets/icons'
import { headerLogo } from '../assets/images'
import { navLinks } from '../constants'
import {useState} from 'react'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className='padding-x py-8 absolute z-10 w-full'>
      <div className='flex justify-between items-center max-container'>
        <img src={headerLogo} alt="logo" width={129} height={29} className='m-0 w-[129px] h-[29px]' />
        <ul className='flex-1 flex justify-center items-center gap-16 max-lg:hidden'>
        {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className='font-montserrat leading-normal text-lg text-slate-gray'
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className='flex gap-2 text-lg leading-normal font-medium font-montserrat max-lg:hidden wide:mr-24'>
          <a href='/'>Sign in</a>
          <span>/</span>
          <a href='/'>Explore now</a>
        </div>
        <div onClick={toggleMenu} className={`hidden max-lg:block`}>
          <img src={hamburger} alt='hamburger icon' width={25} height={25} />
        </div>
        <div className={`fixed top-0 right-0 h-screen w-screen bg-white z-80 ${isMenuOpen ? 'block' : 'hidden'} flex flex-col justify-between align-center`}>
        <div className='w-full text-center'>
          <button onClick={() => setIsMenuOpen(false)} type='button' className='float-right text-2xl rounded-full bg-transparent text-slate-gray m-4'>X</button>
        </div>
        <ul className='flex-1 flex flex-col justify-center items-center gap-1 z-60 mt-10'>
        {navLinks.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className='font-montserrat leading-normal text-xl text-slate-gray' 
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className='w-full text-center'>
        <button type='button' className='m-14 mb-96 rounded-full bg-coral-red text-white border-coral-red p-3'>Login/SignUp</button>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Header