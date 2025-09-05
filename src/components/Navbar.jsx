import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="p-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
                <img src={logo} alt="" className='h-15 w-20'/>
                <span className='text-2xl font-bold text-shadow text-[#F27405]'>PredictFood</span>
            </div>


            <div className='text-white'>
                <ul className='flex space-x-5 items-center justify-center'>
                    <li>Fonctionnalités</li>
                    <li>Tarifs</li>
                    <li>Contact</li>
                    <button className='border border-[#F27405] px-4 py-2 rounded-md'>Réserver ma place</button>
                </ul>
            </div>
           
        </nav>
    );
};

export default Navbar;