import { Link, Outlet } from 'react-router'

function Dashboard_pages() {
  return (
    <div>
        <h2>Admin Dashboard_pages</h2>

        <nav>
          <Link to="/Home_pages">Home_Pages</Link>
          <br />
          <Link to="/Profile_pages">Profile_pages</Link>
          <br />
          <Link to="/Settings_pages">Setting_pages</Link>
        </nav>
        <Outlet />
    </div>
  )
}

export default Dashboard_pages;