import React, { createContext } from 'react'
export const authDateContext = createContext()

function AuthContext({children}) {
    let serverUrl = "http://localhost:13000"
    let value ={
   serverUrl
    }
  return (
    <div>
      <authDateContext.Provider value={value}>
        {children}
      </authDateContext.Provider>
    </div>
  )
}

export default AuthContext
