import { createAsyncThunk, createSlice, current, nanoid } from "@reduxjs/toolkit";

const initialState = {
    employees:  [],
    isLoading: false,
    error: null,
    employeesAPIData: []

}
export const apiData = createAsyncThunk("apiData", async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    return response.json();
})

const Slice = createSlice({
    name: 'addEmployeeSlice',
    initialState,
    reducers: {
        addEmployee: (state, action) => {
            console.log(action);
            const data = {
                id: nanoid(),
                name: action.payload
            }
            state.employees.push(data)
            let empData = JSON.stringify(current(state.employees));
            localStorage.setItem("employees", empData);
        },
        removeEmployee: (state, action) => {
            state.employees = state.employees.filter((item) => item.id !== action.payload);
            localStorage.setItem("employees", JSON.stringify(state.employees));

}
    },
extraReducers: (builder) => {
    builder
        .addCase(apiData.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(apiData.fulfilled, (state, action) => {
            state.isLoading = false;
            state.employeesAPIData = action.payload;
        })
        .addCase(apiData.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        })
}
});

export const { addEmployee, removeEmployee } = Slice.actions;
export default Slice.reducer;