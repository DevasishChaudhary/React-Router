import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <nav style={{ padding: "10px", backgroundColor: "#1f2937", color: "white" }}>
      <Link to="/" style={{ marginRight: "15px", color: "white", textDecoration: "none" }}>Home</Link>
      <Link to="/service" style={{ color: "white", textDecoration: "none" }}>Service</Link>
    </nav>
    </div>
  )
}

export default Navbar