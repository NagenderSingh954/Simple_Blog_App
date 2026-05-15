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
   <div className='w-full'>
   
   {label && <label htmlFor={id} className='block '>{label}</label>}
    <input  ref={ref} type="text" placeholder={placeholder} className={`${className} mt-2 px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full`} {...props} id={id} value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
    </div>
  )
})

export default Input