import React,{useState,useEffect,useRef} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { shownoti,hidenoti } from '../store/notificationslice'

function Sidebar({value}) {
  const {show,msg}=useSelector((state)=>state.notification)

  const dispatch=useDispatch()
    

    // useEffect(() => {
    //     const enterTimer = setTimeout(() => {
    //         dispatch(shownoti('hey there i am '))
    //     }, 100)

    //     // Smooth disappear
    //     const exitTimer = setTimeout(() => {
    //         dispatch(hidenoti())
    //     }, 5000)

    //     return () => {
    //         clearTimeout(enterTimer)
    //         clearTimeout(exitTimer)
    //     }
    // }, [])

    useEffect(() => {

        if (show) {

            const timer = setTimeout(() => {
                dispatch(hidenoti())
            }, 2000)

            return () => clearTimeout(timer)
        }

    }, [show])
    const handler=()=>(
       dispatch(hidenoti())
    )
    
  return (
    
    <>
    <div className={` fixed right-4 top-25 rounded-md bg-black/20 border border-black border-2 py-4 px-5 flex justify-center gap-5 transition-all
    duration-700
    ease-in-out ${show
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-20 opacity-0 pointer-events-none'
                }`
    } >
    <h1 className='text-center font-bold'>{msg}</h1>
    <button onClick={handler}>X</button>
    </div>
    </>
  )
}

export default Sidebar