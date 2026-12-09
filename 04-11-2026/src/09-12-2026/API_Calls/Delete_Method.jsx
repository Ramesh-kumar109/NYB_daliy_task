
function Delete_Method() {

    const Delete_Data = async () => {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Failed to delete data");
            }
        } catch (error) {
            console.error(error);
        }
    }
  return (
    <div>
        <h2>Delete_Method</h2>
        <button onClick={Delete_Data}>Delete</button>
    </div>
  )
}

export default Delete_Method;