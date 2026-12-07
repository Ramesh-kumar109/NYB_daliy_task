import React from 'react'
import { Link, Outlet } from 'react-router'

function Dashboard() {
  return (
    <div>
        <h2>Welcome to Dashboard page</h2>
        <nav>
            <Link to="/profile">Profile</Link>{"||"}
            <Link to="/Setting">Setting</Link>{"||"}
            <Link to="/Report">Report</Link>
        </nav>
        <Outlet/>

    </div>
  )
}

export default Dashboard;