import React from 'react';
import logo from '../assets/logo.png';
import { IoSearchCircleOutline } from "react-icons/io5";
import { FaUserSecret } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";

const Nav = () => {
  return (
    <div className='w-[100vw] h-[70px] bg-[#ecfafaec] z-10 fixed top-0 flex items-center justify-between px-[30px] shadow-md shadow-black'>
      <div className='w-[30%] flex items-center justify-start gap-[10px]'>
        <img src={logo} alt="Logo" className="h-[40px]" />
      </div>

      <div className=' w-[40%]' >
        <ul className='flex items-center justify-center gap-[19px] text-[white] '>
          <li className='text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[20px] rounded-2xl  '>HOME</li>
          <li className='text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[20px] rounded-2xl  '>COLLECTIONS</li>
          <li className='text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[20px] rounded-2xl  '>ABOUT</li>
          <li className='text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[20px] rounded-2xl  '>CONTACT</li>
        </ul>
      </div>
 
      <div className='w-[30%] flex items-center justify-end gap-[20px] '>
        <IoSearchCircleOutline className='w-[60px] h-[60px] text-[#000000] cursor-pointer ' />
        <FaUserSecret className=' w-[40px] h-[50px] text-[#000000] cursor-pointer ' />
        <FaCartPlus className=' w-[40px] h-[50px] text-[#000000] cursor-pointer ' />
        <p className='absolute w-[18px] h-[18px] items-center md:flex justify-center bg-black px-[5px] py-[2px] text-white rounded-full text-[9px] top-[7px] right-[20px] hidden '>10</p>
      </div>
    </div>
  );
};

export default Nav;
