import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// 1.Insert API

export const insertDataAPI = createAsyncThunk('insert', async (userdata) => {
    try {
        let response = await fetch('https://cruddata-1-0i4r.onrender.com/students', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userdata)
        });

        let data = await response.json();
        // console.log(data);
        return data;

    } catch (error) {
        return error.message;
    }
});

// 2. Read API
export const readDataAPI = createAsyncThunk('read', async () => {
    try {
        let response = await fetch('https://cruddata-1-0i4r.onrender.com/students', {
            method: 'GET',
        });

        let data = await response.json();
        // console.log(data);
        return data;

    } catch (error) {
        return error.message;
    }
});

//3. Update API
export const updateDataAPI = createAsyncThunk('update', async (userdata) => {
    try {
        let response = await fetch(`https://cruddata-1-0i4r.onrender.com/students/${userdata.id}`, {
       method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userdata)
        });
        let data = await response.json();
        // console.log(data);
        return data;

    } catch (error) {
        return error.message;
    }
});


// 4. Delete API
export const deleteDataAPI = createAsyncThunk('delete', async (userdata) => {
    try {
        let response = await fetch(`https://cruddata-1-0i4r.onrender.com/students/${userdata.id}`, {
            method: 'DELETE',
        });

        let data = await response.json();
        // console.log(data);
        return data;

    } catch (error) {
        return error.message;
    }
});

export const StudentCrudSlice = createSlice({
    name: "Student-Crud",
    initialState: {
        isLoading: false,
        data: [],
        search: [],
        error: null
    },

    reducers: {
        searchByUser: (state, action) => {
            state.search = action.payload;
        }
    },

    extraReducers: (builder) => {
        // 1. Insert Data
        builder.addCase(insertDataAPI.pending, (state) => {
            state.isLoading = true;

        });
        builder.addCase(insertDataAPI.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data.push(action.payload);

        });
        builder.addCase(insertDataAPI.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });

        // 2. Read Data
        builder.addCase(readDataAPI.pending, (state) => {
            state.isLoading = true;

        });
        builder.addCase(readDataAPI.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;

        });
        builder.addCase(readDataAPI.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });


       // 3. Update Data
        builder.addCase(updateDataAPI.pending, (state) => {
            state.isLoading = true;

        });
        builder.addCase(updateDataAPI.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;

        });
        builder.addCase(updateDataAPI.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });

               // 4. Delete Data
        builder.addCase(deleteDataAPI.pending, (state) => {
            state.isLoading = true;

        });
        builder.addCase(deleteDataAPI.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;

        });
        builder.addCase(deleteDataAPI.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload
        });





    }
});
export default StudentCrudSlice.reducer;
export const { searchByUser } = StudentCrudSlice.actions;