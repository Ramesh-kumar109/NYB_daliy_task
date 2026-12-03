import { useState } from 'react'

function Patch() {
    const [name,setName]=useState("ramesh");
    const [email,setEmail]=useState("ramesh@123.com");
    const [error,setError]=useState(null);
    const [loading,setLoading]=useState(false);

    const handle = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: "Ramesh Kumar",
                    email: "rameshkumar@gmail.com"
                })
            });

            if (!response.ok) {
                throw new Error("Updating data failed");
            }

            const data = await response.json();
            console.log(data);
        
            setName(data.name);
            setEmail(data.email);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

  return (
    <>
    <h2>Patch-Method</h2>
    <h2>Name:{name}</h2>
    <h2>Email:{email}</h2>
    {error && <p role="alert">{error}</p>}
    <button onClick={handle} disabled={loading}>
        {loading ? "Updating..." : "Update information"}
    </button>
    </>
  )
}

export default Patch;