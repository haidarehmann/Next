'use client';

import { useDispatch, useSelector } from "react-redux";
import styles from '../showEmp.module.css';
import { removeEmployee } from "../reduxToolkit/slice";

const DeleteEmployee = () => {
    const data = useSelector((state) => state.employees.employees); 
    const dispatch = useDispatch();

    return (
        <>
            <h2>Delete Employee</h2>
            {data?.map((item) => (
                <div key={item.id}>
                    <span>{item.name}</span>
                    <button 
                        className={styles.button} 
                        onClick={() => dispatch(removeEmployee(item.id))}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </>
    );
}

export default DeleteEmployee;
