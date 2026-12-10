import Home_Access from './Home_Access'
import userContext from './Create_Context'
function Manage_Data() {
    const user={
        name:"Ramesh Kumar A",
        role:"software Developer",
        company:"NYB-Infotech Pvt"
    }
  return (
    <div>
        <h2>Manage_Data</h2>

        <userContext.Provider value={user}>
            <Home_Access/>
        </userContext.Provider>
    </div>
  )
}
export default Manage_Data;