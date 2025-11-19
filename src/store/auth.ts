import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
// 
interface Token{
    token: string
}


const initialState :Token = {
    token: ""
}

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        authUser: (state:Token, action: PayloadAction<string>) => {
          return  state = {...state, token: action.payload}
        },
        signOut: (state:Token) => {
            state = {...state, token: ""}
        }
    }
})

export const {authUser, signOut} = userSlice.actions;
export default userSlice.reducer;