import React,{ useState } from 'react';
import Square from './Square';



 function Board() {
  const [state , setState] = useState(Array(9).fill(null));
   const [IsTurnX, setIsTurnX]= useState(true);
// [ null, null, null, null, null, null, null, null, null]

 const handleClick=(index)=>{
   // will handle the onClick event of each square
   if(state[index]!==null){
    return;
   }
  const copyState=[...state]; // creatign a copy of state array 
  copyState[index]=IsTurnX?'X':'O'; //updating the clicked sqauare with 'X'
  setState(copyState); //updating the state with new copyState
  setIsTurnX(!IsTurnX); // toggling the turn  
 }





 const  checkWinner=()=>{
  // implement winner checking logic here
  // return 'X' or 'O' if there's a winner, else return null(draw or ongoing)

  const winnerLogic =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ];

  for(let logic of winnerLogic){
      console.log(logic);
      const [a,b,c]=logic; // array destructuring 
      if (state[a]!== null && state[a]===state[b]&& state[a]===state[c]){
        return state[a];
      }
     
  }
  return false;
 }

const isTrueWinner= checkWinner();
const resetHandler=()=>{
  setState(Array(9).fill(null));
}
  return (
    
    < div className="board">

      
      {isTrueWinner?(<>{isTrueWinner}  Won the game <button onClick={resetHandler}>Play Again </button></>):(
        <>
        <h1>Please {IsTurnX?'X':'O'} is your Move </h1>
      <div className="board-row">
        <Square onClick={()=>handleClick(0)} value ={state[0]}/> 
        <Square onClick={()=>handleClick(1)} value ={state[1]}/> 
        <Square onClick={()=>handleClick(2)} value ={state[2]}/> 
      </div>
      <div className="board-row"> 
       <Square onClick={()=>handleClick(3)} value ={state[3]}/> 
        <Square onClick={()=>handleClick(4)} value ={state[4]}/> 
        <Square onClick={()=>handleClick(5)} value ={state[5]}/>
      </div>
      <div className="board-row">
       <Square onClick={()=>handleClick(6)} value ={state[6]}/> 
        <Square onClick={()=>handleClick(7)} value ={state[7]}/> 
        <Square onClick={()=>handleClick(8)} value ={state[8]}/>
      </div>
      
    </>
      )}
    </div>
  );
}

export default Board;