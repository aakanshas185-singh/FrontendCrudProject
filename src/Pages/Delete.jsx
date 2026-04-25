import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import Alert from 'react-bootstrap/Alert';
import {deleteDataAPI} from '../Redux/Slices/StudentCrudSlice';
import { useDispatch } from 'react-redux';
import { NavLink, useNavigate ,useParams} from "react-router-dom";
import { useSelector } from 'react-redux';



function Create(props) {
 const { id } = useParams();// user Id
    const [userdata, setUserData] = useState([]);

    const data = useSelector((state) => state.allData.data);

    useEffect(() => {
        if (id) {
            let filterData = data.filter((value) => value.id == id);
            console.log(filterData);
            setUserData(filterData[0]);
        }
    },[]);


    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(deleteDataAPI(userdata));
        alert('Data Deleted Successfully..');
        navigate('/');
    }

  return (
    <div>

     <Alert variant='success'>
               <Alert.Heading className='text-center'>Create Page</Alert.Heading>
            </Alert>
            
<div className='container form-box'>
    <Form  onSubmit={handleSubmit} method='POST'>
      <Row className="mb-3">
        <Form.Group as={Col}  controlId="formGridId">
          <Form.Label>Student Id</Form.Label>
          <Form.Control
            required type="number" name='id' placeholder="Enter Id"  
            onChange={(e)=>setUserData({...userdata, id:e.target.value})} />
        </Form.Group>


        <Form.Group as={Col} controlId="formGridName">
          <Form.Label>Student name</Form.Label>
          <Form.Control required type="text" name='name' placeholder="Enter name"
            onChange={(e)=>setUserData({...userdata, name:e.target.value})}   />
        </Form.Group>
</Row>
     <Row>
        <Form.Group as={Col} controlId="formGridAge">
          <Form.Label>Student Age</Form.Label>
            <Form.Control type="number" name='age' placeholder="Enter  Age" required
             onChange={(e)=>setUserData({...userdata, age:e.target.value})}  />
        </Form.Group>

         <Form.Group as={Col} controlId="formGridEmail">
          <Form.Label>Student Email</Form.Label>
            <Form.Control type="email" name='email' placeholder="Enter  Email" required
             onChange={(e)=>setUserData({...userdata, email:e.target.value})}  />
        </Form.Group>
    </Row>

      <Row className="mb-3">

        <Form.Group as={Col}  controlId="formGridCity">
          <Form.Label> Student City</Form.Label>
          <Form.Control type="text" name='city' placeholder=" Enter City" required
          onChange={(e)=>setUserData({...userdata, city:e.target.value})} />
        </Form.Group>

        <Form.Group as={Col} controlId="fromGridPhone">
          <Form.Label>Student Phone no.</Form.Label>
          <Form.Control type="number"  name='number' placeholder="Enter Phone Number" required 
          onChange={(e)=>setUserData({...userdata, phone:e.target.value})}/>
        </Form.Group>
</Row>
<Row>

  <Form.Group as={Col} controlId="fromGridPhone">
          <Form.Label>Student Address</Form.Label>
          <Form.Control type="text"  name='Address' placeholder="Enter Address" required 
          onChange={(e)=>setUserData({...userdata, address:e.target.value})}/>
        </Form.Group>

        <Form.Group as={Col} controlId="fromGridPhone">
          <Form.Label>Student Gender</Form.Label>
           <Form.Select aria-label="Default select example"  onChange={(e)=>setUserData({...userdata, gender:e.target.value})} >
      <option>choose</option>
      <option value="1">Male</option>
      <option value="2">Female</option>
      <option value="3">Other</option>
    </Form.Select>
        </Form.Group>
      </Row>

      <Form.Group className="mb-3">
        <Form.Check
          required
          label="Agree to terms and conditions"
          feedback="You must agree before submitting."
          feedbackType="invalid"
        />
      </Form.Group>
      <div>
      <Button variant='primary' type="submit">Delete</Button>&nbsp; &nbsp;&nbsp;
      <NavLink to='/'  className='btn btn-success mx-4 '>Home</NavLink>
      </div>
    </Form>
    </div>
    </div>
  );
}

export default Create;