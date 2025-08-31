import React from 'react'

const OrangeButton = (props) => {
  return (
      <>
          <button className='OrangeButton' style={{
                fontSize: "18px",
                fontWeight: "500",
                borderRadius: "5px",
                outline: "none",
                padding: "10px 30px"
      }}>{props.text}</button>
      </>
  )
}

export default OrangeButton