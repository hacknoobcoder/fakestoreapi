import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import FakeStoreApi from './Hook/FakeStoreApi'
import Input from './Components/Input'

function App() {
  

  return (
    <>

    <div 
    className='flex justify-end bg-amber-600 text-2xl  text-white'>
      <h1 className='flex justify-start'>FakeStoreApi</h1>
      
    <a className='mr-9'  href="HOME"> Home </a>
    <a className='mr-9'  href="Services"> Services</a>
    <a className='mr-9' href="Settings">Settings</a>
    
    
    </div>
    <Input/>
    </>
  )
}

export default App
