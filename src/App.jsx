import React from 'react'
import Section1 from './assets/components/section1/section1/Section1'
import Section2 from './assets/components/section1/section2/Section2'
import Navbar from "./assets/components/section1/section1/Navbar";
import Page1content from './assets/components/section1/section1/Page1content'

const App = () => {
  const users=[{
    img:'https://plus.unsplash.com/premium_photo-1731355866971-42046925bb95?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D',
    intro:'',
     color:'red',
    tag:'Satisfied'
  },
  {
    img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
    intro:'',
     color:'royalblue',
    tag:'Underserved'
  },
{
    img:'https://plus.unsplash.com/premium_photo-1675008166610-deb4c5c62ddc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZyUyMG9uJTIwbGFwdG9wfGVufDB8fDB8fHww',
    intro:'',
    color:'black',
    tag:'UnderBanked'
  },
  {
    img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
    intro:'',
     color:'pink',
    tag:'openTowork'

  }
  ]

  return (
    <div>
      <Navbar />
      <Section1 users={users}/>
      <Section2 />
      
    </div>
  )
}

export default App