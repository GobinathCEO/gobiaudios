import { createSlice } from "@reduxjs/toolkit"

export interface HomeState {
  name:string
}

const intialState: HomeState ={
    name:''
}

export const homeSlice = createSlice({
 name:'home',
 initialState:intialState,
 reducers:{
    updateName:(state,action)=>{
        state.name = action.payload
    }
 }
})

export const {updateName} = homeSlice.actions
export default homeSlice.reducer