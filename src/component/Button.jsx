import React from 'react'

function Button({
    children,
    type=`button`,
    bgColor='bg-blue-500',
    textColor='text-white',
    className='',
    ...props

}) {
  return (
    <button className={`${className} ${bgColor} ${textColor} px-6 py-2 rounded-md`}{...props}>
      {children}
    </button> 
  )
}

export default Button