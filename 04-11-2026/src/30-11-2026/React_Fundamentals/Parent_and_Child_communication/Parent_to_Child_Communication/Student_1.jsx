function Student_1(props) {
  return (
    <div>
        <h2>Student_1</h2>
        <h2>Parent to Child communication using Props method..</h2>
        <h2>Name:{props.name}</h2>
        <h2>Age:{props.Age}</h2>
        <h2>Company:{props.Company}</h2>
    </div>
  )
}

export default Student_1