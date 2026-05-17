import React, { createContext, useEffect } from 'react'
import { getlocalstorage } from '../localstorage/localstorage'
import { useState } from 'react'
export const data=createContext()
const context = ({children}) => {
    const [userdata, setuserdata] = useState([])
    useEffect(function(){
        const {users,sellers}=getlocalstorage()
        setuserdata({users,sellers})
    },[])
  return (
    <div>
      <data.Provider value={userdata}>
      {children}
        </data.Provider>  
    </div>
  )
}

export default context
