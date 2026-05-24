import React, { useEffect, useId, useState } from 'react'
import appwriteService from '../appwrite/appconfig';
import { Link } from 'react-router';
import { useSelector } from 'react-redux';

function Postcart({ $id, title, 
featuredImage,username }) {
  
  

    return (
      <>
        
        <Link to={`/post/${$id}`}>
         
          <div className='w-full h-fit bg-gray-100 rounded-lg p-4 cursor-pointer'>
            <div>
              <img src={appwriteService.gettingFileView(
featuredImage)} alt={title} className='w-full rounded-md mb-4' />

            </div>
                <div>
                  <h1 className='text-sm text-gray-500 font-mono'>Posted by:{username}</h1>
                </div>
              <h3 className='text-lg font-bold'>{title}</h3>
          </div>
          
        </Link>
      </>
      
    )
  }

export default Postcart