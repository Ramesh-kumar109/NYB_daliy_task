import { useEffect, useState } from 'react'

function Delete_Method() {
  const [user, setUser] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch the data");
        }
        return response.json();
      })
      .then(setUser)
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setLoading(false));
  }, []);

  const deleteUser = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete the data");
        }
        setUser((users) => users.filter((item) => item.id !== id));
        
      })
      .catch((deleteError) => setError(deleteError.message));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
        <h2>Delete_Method</h2>
          {user.map((user)=>(
             <div key={user.id}>
                <p>{user.name}-{user.email}</p>

        <button onClick={() => deleteUser(user.id)}>Remove</button>
             </div>
          ))}
    </div>
  )
}

export default Delete_Method;


