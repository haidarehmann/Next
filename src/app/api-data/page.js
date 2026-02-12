"use client";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { apiData } from "../reduxToolkit/slice";

const APIData = () => {
  const dispatch = useDispatch();
  const employeesAPIData = useSelector(
    (state) => state.employees.employeesAPIData
  );

  const isLoading = useSelector((state) => state.employees.isLoading);
  const error = useSelector((state) => state.employees.error);

  useEffect(() => {
    dispatch(apiData());
  }, [dispatch]);

  return (
    <>
      <h2>API Data</h2>

      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {employeesAPIData.length > 0 ? (
        employeesAPIData.map((employee) => (
          <div key={employee.id}>
            <h3>{employee.name}</h3>
            <p>{employee.email}</p>
          </div>
        ))
      ) : (
        !isLoading && <p>No Data Available</p>
      )}
    </>
  );
};

export default APIData;
