import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className=' absolute top-0 left-0 p-8 flex flex-col justify-between  h-full w-full' >
        <div>
        <h2 className='bg-white h-10 w-10 rounded-full flex justify-center items-center font-semibold text-xl'>{props.id+1}</h2>
     </div>
     <div>
        <p className=' text-lg leading-relaxed text-white mb-14'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla, minima</p>
     
     <div className='flex justify-between'>
        <button className='bg-blue-800 font-medium text-white rounded-full py-2 px-8'>{props.tag}</button>
        <button  className='bg-blue-800 font-medium text-white rounded-full py-2 px-3'><i className="ri-arrow-right-line"></i></button>
     </div>
     </div>
    </div>
  )
}

export default RightCardContent
