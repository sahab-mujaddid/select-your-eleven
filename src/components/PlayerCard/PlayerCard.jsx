import React, { use } from "react";
import user from "../../assets/user1.png";
import report from "../../assets/report1.png";
import { useState } from "react";

const PlayerCard = ({player,setAvailableBalance,availableBalance,purchasedPlayers,setPurchasedPlayers}) =>{
    
const [isSelected,setIsSelected] = useState(false)

return(
<div className="card bg-base-100 w-96 shadow-sm p-4 ">
  <figure>
    <img 
      src={player["player-image"]}
      alt="img"  className="w-full h-[300px]"/>
  </figure>
  
  <div className="card-body mt-4">
    <div className="flex gap-1">
        <img src={user} alt="" />
    <h2 className="card-title ml-2">{player["player-name"]}</h2>
    </div>
    
    <div className="flex justify-between border-b-2 pb-2">
<div className="flex items-center gap-2 "> 
    <img className="w-[20px] h-[20px]" src={report} alt="" />
    <span className="ml-2">{player["player-country"]}</span>
   </div>
   <button className="btn">All Rounder</button>
    </div>
   
   <div className="flex justify-between ">
    <span>
        Rating
    </span>
    <span>{player["rating"]}
    </span>
   </div>
<div className="flex justify-between ">
    <span>
        {player["batting-style"]}
    </span>
    <span>{player["bowling-style"]}
    </span>
   </div>
    <div className="card-actions mt-4d ">
        <p>Price:${player["price"]}</p>
        
      <button disabled={isSelected}  onClick={()=>{ setIsSelected(true) 
setAvailableBalance(availableBalance - Number(player.price.replace("$", "").replace("USD", "").replace(/,/g, "").trim()));
setPurchasedPlayers([...purchasedPlayers,player])} } className="btn">{isSelected===true?"Selected":"choose player"}</button>
    </div>
  </div>
</div>)

 };

 export default PlayerCard;