import React from 'react'
import { NavLink } from 'react-router'
import OffCanvas from './OffCanvas'

export default function Navbar() {
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
    <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">ReactEcommerce</NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
            <NavLink className="nav-link active px-2" aria-current="page" to="/">Home</NavLink>
            </li>
            <li className="nav-item px-2">
                <NavLink 
                    className="nav-link" 
                    data-bs-toggle="offcanvas" to="#offcanvasScrolling" role="button" aria-controls="offcanvasScrolling"
                    >Cart(0)</NavLink>
            </li>
        </ul>
        </div>
    </div>
    </nav>
    <OffCanvas />
    </>

  )
}