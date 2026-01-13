import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
      <h2 className='bg-white text-2xl font-semibold rounded-full h-14 w-14 flex justify-center items-center'>{props.id+1}</h2>
        <div>
            <p className='text-lg text-shadow leading-normal text-white mb-14'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore quo, laudantium nisi vitae nam adipisci.</p>
            <div className='flex justify-between'>
         <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
         <button className='bg-blue-600 text-white font-medium px-4 py-3 rounded-full'><i className="ri-arrow-right-line"></i></button>
        </div>
       </div>
    </div>
      
  )
}

export default RightCardContent
