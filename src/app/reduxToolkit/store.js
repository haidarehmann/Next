import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./slice"; 
import studentReducer from "./mySlice"; 

export const store = configureStore({
  reducer: {
    employees: employeeReducer, 
    students: studentReducer
  },
  devTools: true,
});
