import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import BootstrapNavbar from 'react-bootstrap/Navbar';  // rename kiya
import { NavLink } from 'react-router-dom';            // missing import

const Navbar = () => {
  return (
    <BootstrapNavbar bg="dark" data-bs-theme="dark">
      <Container>
        <BootstrapNavbar.Brand as={NavLink} to="/">
          My App
        </BootstrapNavbar.Brand>

        <Nav className="me-auto">
          <Nav.Link as={NavLink} to="/">
            Home
          </Nav.Link>

          <Nav.Link as={NavLink} to="/book/list">
            Add Listing
          </Nav.Link>
        </Nav>

      </Container>
    </BootstrapNavbar>
  )
}

export default Navbar;