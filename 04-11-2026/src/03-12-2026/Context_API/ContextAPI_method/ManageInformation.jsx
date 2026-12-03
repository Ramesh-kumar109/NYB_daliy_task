import User from './Create_Context'
import User_Profile from "./User_Profile"

function ManageInformation() {
 const name="Ramesh kumar.A",Email="ramesh@123gmail.com",Company="NYB Infotech Pvt"   // Provider which mean  we can access read the values. 

  return (
    <div>
        <h2>ManageInformation</h2>
        <User.Provider value={{ name, Email, Company }}>
          <User_Profile/>
        </User.Provider>
    </div>
  )
}

export default ManageInformation;