import React from 'react'

const Message = ({message}: {message: string}) => {
  return (
    <section className='bg-transparent flex justify-center items-center text-center text-lg rounded-lg w-full h-[150px]'>
      {message}
    </section>
  )
}

export default Message
