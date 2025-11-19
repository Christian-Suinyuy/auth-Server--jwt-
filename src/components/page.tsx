import { useSelector } from "react-redux"
import { useGetUsersQuery } from "../store/apiSlice"
import type { RootState } from "../store/store"
interface User{
    id: number,
    name: string,
    email: string
}
const Page = ()=>{
    const token = useSelector((state:RootState)=> state.auth.token)
    console.log(token)
    const {data, error, isLoading, refetch} = useGetUsersQuery()
    console.log(isLoading)
    return (

        <section className="flex items-center justify-around">
            {isLoading ? <p>loading</p>
            :<ol>
                {
                    data?.map((user: User)=> <ul key={user.id}>
                        <li>ID: {user.id}</li>
                        <li>Name: {user.name}</li>
                        <li>Email: {user.email}</li>
                        <hr />
                    </ul>
                    )
                }
            </ol>
        }
        <button 
        className="p-2 rounded bg-blue-500 w-20 mt-30"
        onClick={()=> refetch()}>hello</button>
        </section>
    )
}

export default Page