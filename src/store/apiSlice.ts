import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
export const api = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:8080/",
        prepareHeaders: (headers, {getState}) => {
            // const state:RootState
            const token = (getState() as RootState ).auth.token;

            if (token) {
                headers.set("authorization", `Bearer ${token}`);
            }

            headers.set("Content-Type", "application/json");
            return headers;
        }
    }),
    endpoints: (builder)=>({
        getUsers: builder.query<any[], void> ({
            query: ()=> "user",
        }),

        createUser: builder.mutation({
            query: (data)=> ({
                url: "/user",
                method: 'Post',
                body: data
            })
        }),

        logIn: builder.mutation({
            query: (credencials)=>({
                url: "/user/login",
                method: 'Post',
                body: credencials
            })
        })

    })
})

export const {
    useGetUsersQuery,
    useCreateUserMutation,
    useLogInMutation
} = api