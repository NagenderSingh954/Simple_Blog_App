import React, { useId } from 'react'

function Select({
    label,
    options,
    className='',
    ...props
},ref) {
    const id= useId(); 
  return (
    <div className='w-full'>
        {label && <label className='block' htmlFor={id}>{label}</label>}
        <select ref={ref} className={`${className} mt-2 px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full`} {...props} id={id}>
            {options.map((option) => (
                <option key={option} value={option}>
                    {option}
                </option>
            ))}
        </select>
    </div>
  )
}
    
export default React.forwardRef(Select)