import React from 'react'
import { useState } from 'react';
    
  
 const  Square=(props) =>{

  return (
    <div className='square' 
    onClick={props.onClick} // passed from Board.jsx when Square is used 
    style={{width:'100%', height:'100px', border:'1px solid white', display:'flex', justifyContent:'center', alignItems:'center'}}>

   <h1>{props.value}</h1> 
   
    </div>
  );
   
}

  


export default Square;