import React from 'react'
import Page1content from './Page1content'


const Section1 = (props) => {
  console.log(props.users)
  return (
    <div className='h-screen w-full bg-blue-900'>
      
    <Page1content users={props.users} />
    </div>
  )
}

export default Section1