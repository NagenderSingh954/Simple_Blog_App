import React from 'react'
import appwriteService from '../appwrite/appconfig';
import { Link } from 'react-router';

function Postcart({ $id, title, featuredImage }) {
    return (
      
        <Link to={`/post/${$id}`}>
          <div className='w-full bg-gray-100 rounded-lg p-4 cursor-pointer'>
            <div>
              <img src={appwriteService.getFilePreview(featuredImage)} alt={title} className='w-full h-48 object-cover rounded-md mb-4' />
            </div>
              <h3 className='text-lg font-bold'>{title}</h3>
          </div>
        </Link>
        
      
    )
  }

export default Postcart