import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { LogIn } from "lucide-react";

let userExist = JSON.parse(localStorage.getItem('user'))

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: userExist || null,
        isLoading : false,
        isSuccess : false,
        isError : false,
        message : "error message "

    },
    reducers: {},
    extraReducers: builder => {
        builder
        .addCase(registerUser.pending , (state , action) => {
            state.isLoading = true
            state.isSuccess = false
            state.isError = false
            state.message = ""
        })
        .addCase(registerUser.fulfilled , (state , action) => {
            state.isLoading = false
            state.isSuccess = true
            state.isError = false
            state.user = action.payload
            state.message = ""
        })
        .addCase(registerUser.rejected , (state , action) => {
            state.isLoading = false
            state.isSuccess = false
              state.isError = true
            state.message = action.payload
        })
           .addCase(logoutUser.fulfilled , (state , action) => {
            state.isLoading = false
            state.isSuccess = false
            state.isError = false
            state.message = ""
            state.user = null
        })
         .addCase(loginUser.pending , (state , action) => {
            state.isLoading = true
            state.isSuccess = false
            state.isError = false
            state.message = ""
        })
        .addCase(loginUser.fulfilled , (state , action) => {
            state.isLoading = false
            state.isSuccess = true
            state.isError = false
            state.user = action.payload
            state.message = ""
        })
        .addCase(loginUser.rejected , (state , action) => {
            state.isLoading = false
            state.isSuccess = false
              state.isError = true
            state.message = action.payload
        })
    }
})


export default authSlice.reducer


//Register User
export const registerUser = createAsyncThunk("AUTH/REGISTER", async( formData, thankAPI) => {
    try {
        const response = await axios.post('/api/user/register', formData)
        localStorage.setItem('user', JSON.stringify(response.data))
        return response.data;
        
    } catch (error) {
        const message = error.response.data.message
        return thankAPI.rejectWithValue(message);
        
    }
    
})

//Logout User
export const logoutUser = createAsyncThunk("AUTH/LOGOUT", async() => {
   localStorage.removeItem('user')
})

//Login user

export const loginUser = createAsyncThunk("AUTH/LOGIN", async( formData, thankAPI) => {
    try {
        const response = await axios.post('/api/user/login', formData)
        localStorage.setItem('user', JSON.stringify(response.data))
        return response.data;
        
    } catch (error) {
        const message = error.response.data.message
        return thankAPI.rejectWithValue(message);
        
    }
    
})