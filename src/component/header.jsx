import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import {Link, NavLink} from "react-router-dom"
// import Contect from "../pags/contect"

function Header(){
  
  const counter=useSelector((e)=> e.newConter.item)

  const dispatch=useDispatch()
  const handleincrement=()=>{
    dispatch(increment())
  }
  const [IsOpen,setIsOpen]=useState(false)
  const handleIsOpen=()=>{
    if(IsOpen===false){
      setIsOpen(true)

    }

    else{
      setIsOpen(false)
    }
  }

  useEffect(()=>{
    HandleRead()
  },[])
  
  return<>
  
  {/* desktop */}
  
  <div className="hidden sm:flex justify-between px-10 py-6">
          <div>
            <h1 className="text-3xl font-semibold text-primaryColor">RIMA<span className="text-black">Care</span></h1>

          </div>
          <div className="">
            <ul className="flex space-x-8 mt-2 text-2xl">
              <NavLink to={"/"}><li>Home</li></NavLink>
            {/* <Link to={"/"}><li>Home</li></Link> */}
            <Link to ={"/doctor"}><li>Doctors</li></Link> 
             <Link to ={"/About"}> <li>About</li></Link> 
              <Link to ={"/Contact"}> <li>Contect</li></Link> 

            </ul>

          </div>
          <div className="text-1xl font-semibold space-x-5">
          <button className="px-14 py-4 rounded-md bg-secondColor text-primaryColor">SING IN</button>
          <button className="px-14 py-4 rounded-md bg-primaryColor text-secondColor">log in</button>

          </div>
          <div className="relative">
            <i  class="fa-solid fa-users text-3xl text-primaryColor"><span className="absolute -top-4  -right-5 text-sm bg-primaryColor text-secondColor font-bold px-2 py-0.5 rounded-full">(0)</span></i>
          </div>
          
  </div>

  {/* mobile */}
  <div className="sm:hidden">
  
    
  <div className=" justify-between px-6 py-6">
          <div className="flex justify-between px-6">
            <h1 className="text-3xl font-semibold text-primaryColor">RIMA<span className="text-black">Care</span></h1>
            <i onClick={handleIsOpen} className="fa-solid fa-bars text-2xl"></i>
            

          </div>
          {/* <div className="bg-red-500 "> */}
          
          <div style={{display:IsOpen===true? "block" :" "}} onClick={handleIsOpen} className="bg-[#abf0ff] w-[320px] space-y-6  mt-10 hidden  animate-slide ">
            <ul className="text-2xl text-center font-semibold py-10 space-y-20">
            <Link to={"/"}><li className="hover:bg-secondColor text-[#014f60]  w-[250px] h-10  rounded-lg  shadow-lg ml-8">Home</li></Link>
            <Link to={"/doctor"}><li  className="hover:bg-secondColor text-[#014f60]  w-[250px] h-10  rounded-lg shadow-lg  ml-8" >Doctors</li></Link>
            <Link to={"/About"}><li  className="hover:bg-secondColor text-[#014f60]  w-[250px] h-10  rounded-lg shadow-lg  ml-8">About</li></Link> 
            <Link to={"/Contect"}><li  className="hover:bg-secondColor text-[#014f60]  w-[250px] h-10  rounded-lg shadow-lg  ml-8">Contect</li></Link> 
            </ul>
            <div className="relative">
            <i class="fa-solid fa-users text-3xl text-primaryColor ml-8"><span className="absolute -top-4  text-sm bg-primaryColor text-secondColor font-bold px-2 py-0.5 rounded-full">(0)</span></i>
          </div>
          

          <div className="text-1xl font-semibold space-y-5 space-x-4  px-2 flex">
         <div className="mt-4"><button className="w-[140px] py-4 rounded-md  bg-secondColor text-primaryColor">SING IN</button></div> 
          <button className="w-[140px] py-4 rounded-md bg-primaryColor text-secondColor ">log in</button>
          </div>
          
          
          </div>
  </div>
  {/* </div> */}
  

  </div>
  
  
  </>
}
export default Header