import React from 'react'
import Rightcard from './Rightcard'


const Righttext = (props) => {
    console.log(props )
  return (
    <div  id='right'className='h-full flex flex-nowrap gap-10  rounded-3xl p-6 w-2/3 '>
      {props.users.map(function(elem,idx){
         return <Rightcard key={idx} id={idx} color={elem.color} img ={elem.img} tag={elem.tag}/>
      })}
        

       
    </div>
  )
}

export default Righttext