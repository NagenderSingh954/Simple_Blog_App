import { act, useState } from 'react';
import {Logo} from '../index';
import { useNavigate,Link} from 'react-router-dom';
import { useSelector,useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import Logout from '../Logout';
import { shownoti } from '../../store/notificationslice';


function Navbar(){
    const navigate=useNavigate();
    const [menu,setMenu]=useState(false)
     const dispatch=useDispatch()
    const authStatus = useSelector((state) => state.auth.status);
    const userData =useSelector((state)=> state.auth.userData)
    let navitems = [
        { name: "Home", path: "/", active:true},
        { name: "login", path: "/login", active:!authStatus },
        { name: "signup", path: "/signup", active:!authStatus },
        { name: "All Posts", path: "/all-post",active:authStatus },
        { name: "My Posts", path: "/my-post",active:authStatus },
        { name: "Add Post", path: "/add-post",active:authStatus },
    ];
    return(
        <>
        <nav className="navbar bg-slate-800  py-1 px-9 flex items-center justify-between  ">
            <Link to="/"><Logo/></Link>
            <div className='flex items-center justify-around gap-5 '>
            <ul className={`flex justify-between w-sm 
                transition-all duration-700 ease-in-out
                max-md:flex-col max-md:text-center max-md:absolute max-md:w-full max-md:bg-slate-800 max-md:left-1/2 max-md:-translate-x-1/2 z-20
                ${menu ? '  max-md:translate-y-43 ':"max-md:translate-y-[-70%] "}
                `}>
                {navitems.map((item) => (
                    item.active ? (<li key={item.name} className="text-white text-lg font-medium cursor-pointer max-md:mb-9 ">
                        <NavLink to={item.path}>
                            {({isActive})=>(
                               <div>
                                <span className={isActive ? 'text-blue-500':'text-white'}>{item.name}</span>
                                {isActive && ( <div className='w-full bg-amber-300 h-0.5'></div>)}
                               </div>
                            )}
                        </NavLink>
                    </li>) : null
                ))}
                {authStatus && (
                    <li key="logout" className="text-white text-lg font-medium cursor-pointer">
                        <Logout/>
                    </li>
                )
                }
                
                
            </ul>
            {userData && (
                    <button className='flex items-center gap-2 bg-blue-500 px-6 py-2 rounded-md text-white hover:bg-blue-400 '
                        onClick={()=>{
                            dispatch(shownoti('profile page coming soon!'))
                        }}>
                        <i class="fa-regular fa-user"></i>
                        <h1 className=' font-bold '>
                        {userData.name}
                    </h1>
                    </button>
                    
                )}
               <button className='text-white scale-170 md:hidden' onClick={()=>{
                setMenu((pre)=>!pre)
               }}>
                <i class="fa-solid fa-bars"></i>
                </button>
                </div>
        </nav>
        </>
    )
}
export default Navbar;