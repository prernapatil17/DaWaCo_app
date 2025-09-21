import React from 'react'
import { useState } from "react"
import { Menu, X } from "lucide-react";
import logo from "./logo1.jpg"
import fileicon from './fileicon.png'
import user from './user.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          
          <div className="flex text-2xl font-bold text-indigo-600">
           <img src={logo} alt='logoimage' ></img>
           <span className='my-4'>DaWaCo</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-700 hover:text-indigo-600 my-1">
              Language:<select className='border-0'>
              <option value="English"> English</option>
              <option value="Hindi"> Hindi</option>
              <option value="Marathi"> Marathi</option>
              </select>
            </a> 
            
            <a href="#" className=" flex text-gray-700 hover:text-indigo-600 my-1 border-2 rounded-lg border-grey-800 p-1 bg-indigo-100"><img src={fileicon} width={25} height={10}></img>Upload</a>
            <a href="#" className=" flex text-gray-700 hover:text-indigo-600 my-2"><img  src={user} width={30}></img><span className='my-1 px-1'>Signup/Login</span></a>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-4 pb-4 space-y-2">
          <a href="#" className="block text-gray-700 hover:text-indigo-600">Home</a>
          <a href="#" className="block text-gray-700 hover:text-indigo-600">About</a>
          <a href="#" className="block text-gray-700 hover:text-indigo-600">Services</a>
          <a href="#" className="block text-gray-700 hover:text-indigo-600">Contact</a>
        </div>
      )}
    </nav>
  );
}

  