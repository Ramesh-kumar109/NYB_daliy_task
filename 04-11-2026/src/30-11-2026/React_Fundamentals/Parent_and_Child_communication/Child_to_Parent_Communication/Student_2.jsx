function Student_2({props}) {

    const  handleClick=()=>{
        props.sendData({
            name:"Ramesh kumar A",
            City:"Madurai",
            Department:"IT-(Developer Team)",
            Company:"NYB-Infotech Pvt"
        });
    } 
  return (
    <div>
        <h2>Student_2 child to parent Communication</h2>
        <button onClick={handleClick}>Share the details</button>
    </div>
  )
}

export default Student_2;