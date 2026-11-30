import React from 'react'

function Props(props) {

    console.log(`Name:${props.name} Age:${props.age} Email:${props.Email} Course:${props.Course}`)
  return (
    <div>
        <h2>Props are using in one components to another components </h2>
        <h2>Name:{props.name}</h2>
        <h2>Age:{props.age}</h2>
        <h2>Email:{props.Email}</h2>
        <h2>Course:{props.Course}</h2>
    </div>
  )
}

export default Props