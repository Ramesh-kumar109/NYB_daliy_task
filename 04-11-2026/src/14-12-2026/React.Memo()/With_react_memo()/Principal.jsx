import React from 'react'

function Principal({name,email,company,role}) {
    console.log("rendering dispaly");
  return (
    <div>
        <h2>Principal using React.Memo </h2>
        <p> react.memo which is used to unneccessary rerendering of functional components and 
             when its this.props doesn't have changes te value means it will skip. </p>
        <h2>Name:{name}</h2>
        <h2>Email:{email}</h2>
        <h2>Company:{company}</h2>
        <h2>Role:{role}</h2>
    </div>
  )
}

export default React.memo(Principal);