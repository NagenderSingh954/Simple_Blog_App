import React from "react";
import { Link } from "react-router-dom";

export default function Footer(){
    return(
        <>
        <div className=" "> 
        <div className="flex justify-between px-15 items-center py-4 border-gray-200 border-y-2 flex-wrap  ">
            <div>
              <h3 className="text-4xl font-bold">Your <span className="text-orange-400">Logo</span></h3>
            </div>
            <div className="space-x-15 flex flex-wrap"> 
                <div> 
                    <h1 className="font-bold text-lg mt-6 mb-10">RESOURCES</h1>
                    <span className="my-5 text-gray-500 block "><Link to="/">Home</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="/about">About</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="/contact">Contact</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="/blog">Blog</Link></span>
                </div>
                <div>
                    <h1 className="font-bold text-lg mt-6 mb-10">FOLLOW US</h1>
                    <span className="my-5 text-gray-500 block"><Link to="https://github.com" target="_blank">Github</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="https://discord.com" target="_blank">Discort</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="https://twitter.com" target="_blank">Twitter</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="https://instagram.com" target="_blank">Instagram</Link></span>

                </div>
                <div>
                    <h1 className=" font-bold text-lg mt-6 mb-10 ">LEGAL</h1>
                    <span className="my-5 text-gray-500 block"><Link to="/privacy">Privacy Policy</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="/terms">term & Conditions</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="/refund">Refund Policy</Link></span>
                    <span className="my-5 text-gray-500 block"><Link to="/cookies">Cookie Policy</Link></span>
                </div>
            </div>
        </div>
        <div className="flex justify-between px-15 items-center py-4">
            <div>
                <h1> @All Right Are Reserved</h1>
            </div>
            <div className="space-x-5 text-lg">
                <i className="fa-brands fa-facebook-f"></i>
                <i className="fa-brands fa-github"></i>
                <i className="fa-brands fa-discord"></i>
                <i className="fa-brands fa-twitter"></i>

            </div>
        </div>
        </div>
        </>
    )
}