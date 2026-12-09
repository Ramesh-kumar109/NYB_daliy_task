import axios from 'axios';
import { useState, useEffect } from 'react';

function Get_Error_Handling() {

    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        const getUser = async () => {
            setError("");
            setLoading(true);

            try {
                const response = await axios.get("https://jsonplaceholder.typicode.com/users");
                setUsers(response.data);
                console.log(response.data);
            } catch (requestError) {
                setError("Failed to fetch the data.");
                console.error(requestError.message);
            } finally {
                setLoading(false);
            }
        };
        getUser();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>Get_Error_Handling</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.name} -- {user.email} -- {user.phone} -- {user.address.city}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Get_Error_Handling;