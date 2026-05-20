import React from 'react'

const button = ({children,onClick}) => {
  return (
    <div>
        <button onClick={onClick}>{children}</button>
    </div>
  )
}

export default button