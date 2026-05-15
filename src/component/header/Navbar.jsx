import { act, useState } from 'react';
import {Logo} from '../index';
import { useNavigate,Link} from 'react-router-dom';
import { useSelector } from 'react-redux';


function Navbar(){
    const navigate=useNavigate();
    const authStatus = useSelector((state) => state.auth.status);
    let navitems = [
        { name: "Home", path: "/", active:true},
        { name: "login", path: "/login", active:!authStatus },
        { name: "signup", path: "/signup", active:!authStatus },
        { name: "All Posts", path: "/all-post",active:authStatus },
        { name: "Add Post", path: "/add-post",active:authStatus },
    ];
    return(
        <>
        <nav className="navbar bg-slate-800 h-20 p-5 flex items-center justify-between">
            <Link to="/"><Logo/></Link>
            <ul className="flex justify-around w-sm">
                {navitems.map((item) => (
                    item.active ? (<li key={item.name} className="text-white text-lg font-medium cursor-pointer">
                        <button onClick={() => navigate(item.path)} className='hover:text-blue-500'>
                            {item.name}
                        </button>
                    </li>) : null
                ))}
                {authStatus && (
                    <li key="logout" className="text-white text-lg font-medium cursor-pointer">
                        <button onClick={() => navigate("/logout")} className='hover:text-blue-500'>
                            Logout
                        </button>
                    </li>
                )
                }
            </ul>
        </nav>
        </>
    )
}
export default Navbar;