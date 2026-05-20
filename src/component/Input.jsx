import React from 'react'
import { useId } from 'react'


const Input = React.forwardRef(function Input({
    label,
    type='text',
    className='',
     placeholder='Enter text',
    ...props
   
},ref){
    const id = useId()
    const [inputValue,setInputValue] = React.useState("");
  return (
   <div className='w-full grid grid-cols-[auto_1fr] items-center'>
   
   {label && <label htmlFor={id} className='inline-block text-xl'>{label}:</label>}
    <input  ref={ref} type={type} placeholder={placeholder} className={`${className} ml-2 rounded-md px-2 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 `} {...props} id={id}/>
    </div>
  )
})

export default Input