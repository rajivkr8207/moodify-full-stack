import React from 'react'
import { AuthContext } from './auth.context'
import { useState } from 'react'

const AuthProvider = ({ children }) => {
    const [User, setUser] = useState(null)
    return (
        <AuthContext.Provider value={{ User, setUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider