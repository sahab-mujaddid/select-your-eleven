import React from "react";

const SelectedCard = ({player}) =>{
    return(
  <div >
  <div className="border-2 border-gray-300 p-3 items-center flex justify-between rounded-xl">
 <div className="flex items-center "><img src={player["player-image"]} className="h-[50px] w-[50px] rounded-2xl " alt="" />
 <div className="ml-2">
    <h1>{player["player-name"]}</h1>
    <p className="text-xs">{player["batting-style"]}</p>
    </div>
    </div>
 <div><img src="https://i.ibb.co.com/tMWRnJWR/Frame.png" className="items-center" alt="" /></div>
  </div>
</div>
    );
};

export default SelectedCard;