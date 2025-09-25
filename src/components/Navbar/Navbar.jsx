import React from "react";
import navImg from "../../assets/logo.png"
import dollar from "../../assets/dollar1.png"
const Navbar = ({availableBalance}) => {
    return(
        <div className="navbar mx-w-[1200px] mx-auto ">
  <div className="flex-none">
    <button className="btn btn-square btn-ghost">
      
    </button>
  </div>
  <div className="flex-1">
    <a className=" text-xl"><img className="w-[60px] h-[60px]" src={navImg} alt="" /></a>
  </div>
  <div className="flex items-center gap-8">
    <a href="">Home</a>
    <a href="">Fixture</a>
    <a href="">Team</a>
    <a href="">Shedule</a>
    <div className="flex items-center gap-1">
 <span >{availableBalance}</span>
   <span >Coin</span>
   <img src={dollar} alt="" />
    </div>
   
  </div>
</div>

    );
};

export default Navbar;