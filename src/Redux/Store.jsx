import {configureStore}  from "@reduxjs/toolkit";
import StudentCrudSlice from "./Slices/StudentCrudSlice";


const Store = configureStore({
    reducer:{
        allData:StudentCrudSlice
    }
})
export default Store;