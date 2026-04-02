import React from 'react'
import Herotext from './Herotext'
import Arrow from './Arrow'
import Righttext from './Righttext'

const Page1content = (props) => {
  return (
    <div className='h-[90vh]   w-full bg-gray-100  flex items-start pt-20 px-16 relative'>
      <Herotext/>
       <Arrow/>
       <Righttext users={props.users}/>
      

      

    </div>
  )
}

export default Page1content