import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import NavLink from 'react-bootstrap/esm/NavLink';
import { Link, Outlet } from 'react-router';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { searchByUser } from '../Redux/Slices/StudentCrudSlice';

function HomeNavbar() {
  const [searchData, setSearchData] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(searchByUser(searchData));
  }, [searchData]);

  return (
    <div>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container fluid>
          <Navbar.Brand href="#">CRUD</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">

            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: '100px' }}
              navbarScroll
            ><Link to={'/'}>
                <Navbar.Brand>

                  Home

                </Navbar.Brand>
              </Link>
              <Link to={'/create-page'}>
                <Navbar.Brand>

                  Create

                </Navbar.Brand>
              </Link>

            </Nav>
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
                onChange={(e) => setSearchData(e.target.value)}
              />
              <Button variant="outline-success">Search</Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Outlet />
    </div>
  );
}
export default HomeNavbar;