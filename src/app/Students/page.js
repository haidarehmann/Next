'use client';
import {useState} from 'react';
import { useDispatch, useSelector } from "react-redux";
import { addStudents } from "../reduxToolkit/mySlice";

const Students = () => {
    const [std, setStd] = useState('');
    const dispatch = useDispatch();
    const stdData = useSelector((state) => state.students.students);

    return (
        <>
            <h2>Register Students</h2>
            <input 
                type="text" 
                placeholder="Register Students" 
                value={std} 
                onChange={(e) => setStd(e.target.value)}
            />
            <br/><br/>
            <button onClick={() => dispatch(addStudents(std))}>
                Register
            </button>

            <h4>Show Students</h4>
            {stdData?.length > 0 && stdData.map((item) => (
                <h6 key={item.id}>{item.name}</h6>
            ))}
        </>
    );
}

export default Students;
