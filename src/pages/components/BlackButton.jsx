import React from 'react'
import { Button } from 'react-bootstrap'
import '../../App.css'

const BlackButton = () => {
    return (
        <>
            <button className='BlackButton' style={{
                color: "white",
                fontSize: "18px",
                fontWeight: "500",
                borderRadius: "5px",
                outline: "none",
                border: "none",
                padding: "10px 30px"
            }}>Learn More</button>
        </>
  )
}

export default BlackButton