import React, { useEffect } from 'react'
import Table from 'react-bootstrap/Table';
import Alert from 'react-bootstrap/Alert';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import DeleteIcon from '@mui/icons-material/Delete';
import UpdateIcon from '@mui/icons-material/Update';
import { useDispatch, useSelector } from 'react-redux';
import { readDataAPI } from '../Redux/Slices/StudentCrudSlice';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { deleteDataAPI } from '../Redux/Slices/StudentCrudSlice';


function Home(props) {
    let [radioData, setRadioData] = useState(" ");
    const dispatch = useDispatch();
    const data = useSelector((state) => state.allData.data);

    //Search
    const searchData = useSelector((state) => state.allData.search);


    useEffect(() => {
        dispatch(readDataAPI());
    }, [])

    return (
        <div >

            <Alert variant='success'>
                <Alert.Heading className='text-center'>Home Page</Alert.Heading>
            </Alert>

            {/* Gender Section */}
            <div className="container gender-box">
                <div className="form-check form-check-inline">
                    <input className="form-check-input" checked={radioData === " "} type="radio" name="gender" id="inlineRadio3" onChange={() => setRadioData(" ")} />
                    <label className="form-check-label" htmlFor="inlineRadio3"> All </label>
                </div>
                <div className="form-check form-check-inline">
                    <input className="form-check-input" checked={radioData === "Male"} type="radio" name="gender" id="inlineRadio1" value="Male" onChange={(e) => setRadioData(e.target.value)} />
                    <label className="form-check-label" htmlFor="inlineRadio1">Male</label>
                </div>
                <div className="form-check form-check-inline">
                    <input className="form-check-input" checked={radioData === "Female"} type="radio" name="gender" id="inlineRadio2" value="Female" onChange={(e) => setRadioData(e.target.value)} />
                    <label className="form-check-label" htmlFor="inlineRadio2">Female</label>
                </div>

            </div>
            {/* Gender Section */}


            <div className='container'>


                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>Student ID</th>
                            <th>Student Name</th>
                            <th>Student Email</th>
                            <th>Student Age</th>
                            <th>Student Gender</th>
                            <th>Student Address</th>
                            <th>Student Action</th>

                        </tr>
                    </thead>

                    <tbody>


                        {
                            data.filter((value) => {
                                if (searchData.length == 0) {
                                    return value
                                } else {
                                    return value.name.toLowerCase().includes(searchData.toLowerCase())
                                }
                            }).filter((value) => {
                                if (radioData == 'Male') {
                                    return value.gender == radioData;
                                }else if (radioData == "Female") {
                                    return value.gender == radioData;
                                } else {
                                    return value;
                                }
                            }).map((value) => {
                                console.log(value);
                                return (
                                    <tr key={value.id} align='center'>
                                        <td>{value.id}</td>
                                        <td>{value.name}</td>
                                        <td>{value.email}</td>
                                        <td>{value.age}</td>
                                        <td>{value.gender}</td>
                                        <td>{value.address}</td>


                                        <td>
                                            <button className='btn btn-success'><AutoStoriesIcon />Read</button>
                                            <Link to={`/update-page/${value.id}`}>
                                                <button className='btn btn-outline-warning mx-2'> <UpdateIcon />Update</button>
                                            </Link>
                                            <Link to={`/delete-page/${value.id}`}>
                                            <button className='btn btn-danger' ><DeleteIcon />Delete</button>
                                            </Link>
                                        </td>
                                    </tr>

                                )
                            })
                        }
                    </tbody>
                </Table>
            </div>
        </div>
    );
}
export default Home;