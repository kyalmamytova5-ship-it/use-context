import React, {useContext} from 'react'
import {UserContext} from '../../context/UseContext'

const User = () => {

    const user = useContext(UserContext)
  return (
    <div>
        <h1>{user}</h1>
    </div>
  )
}

export default User