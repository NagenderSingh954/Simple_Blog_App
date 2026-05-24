import React, { useState,useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
function Protected({ children, authentication = true }) {
    const navigator = useNavigate();
    const authStatus = useSelector((state) => state.auth.status);  // we can only use the authStatus 
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        if (authentication && authStatus !== authentication) {
            navigator('/login');
        } else if (!authentication && authStatus !== authentication) {
            navigator('/');
        }
        setLoading(false);
    }, [authStatus, authentication, navigator])

    return (
        loading ? <div>Loading...</div> : <>{children}</>
  )
}

export default Protected