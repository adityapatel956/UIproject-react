
import React from 'react'

const Rightcard = (props) => {
  return (
    <div className='h-full shrink-0 w-80 p-5'>
      
      <div className='h-full w-full  overflow-hidden relative rounded-3xl'>
        
        <img 
          className='h-full w-full object-cover'
          src={props.img}
          alt="image"
        />

        <div className='absolute top-0 left-0 h-full w-full bg-black/30'></div>

        <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between text-white'>
          
          <h2 className='rounded-full h-10 w-10 flex justify-center items-center text-3xl font-bold'>
            {props.id+1}
          </h2>

          <div>
            <p className='mb-4 text-shadow-2xl  w-[90%] text-sm'>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ullam repudiandae quae iusto molestias mollitia nam rem doloribus dolor? Porro iste minima reprehenderit sunt neque laudantium perferendis architecto corrupti sit aut.
            </p>

            <div className='flex items-center justify-between'>
              <button style={{backgroundColor:props.color}} className=' text-white px-4 py-2 rounded-full text-sm'>
   {props.tag}
</button>

              <button className='bg-blue-600 text-black p-2 rounded-full'>
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Rightcard