import { useRef, useState } from "react"
import Alert from "./alert"
import { useCreateUserMutation, useGetUsersQuery, useLogInMutation } from "../store/apiSlice"
import { authUser } from "../store/auth"
import { useDispatch } from "react-redux"
type form = React.ChangeEvent<HTMLFormElement>

const Form = ()=>{
    const dispatch = useDispatch()

    useGetUsersQuery()
    const [createUser, { isSuccess, error:createError}] = useCreateUserMutation();
    const [logIn] = useLogInMutation()

 
    createError && console.log(createError)
    const [formType, setType] = useState ("Sign Up")
    const [formLog, setFormLog] = useState <string> ("")
    const toggleType = ()=>{
        setType(f=> f= f == "Sign Up" ? "log In": "Sign Up")
    }
    const [firstName, setFirst] = useState<string> ("")
    const [lastName, setLast] = useState<string>("")
    const [email, setmail] = useState<string>("")
    const pass = useRef<HTMLInputElement> (null)
    const confirmPass = useRef<HTMLInputElement> (null)

    const changeName = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setFirst(()=> e.target?.value)
    }

    const changeLast = (e:React.ChangeEvent<HTMLInputElement>)=>{
        console.log(e.target.value)
        setLast(e.target?.value)
    }

    const changeMail = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setmail(e.target.value)
    }

    function resetLog(newLogs:string){
        setFormLog(()=> newLogs)
            setTimeout(()=>{
                setFormLog(()=> "")
            }, 15000)
    }

    const resetPassword = ()=>{
        if (pass.current?.value && confirmPass.current?.value){
            pass.current.value = ""
            confirmPass.current.value = ""
        }
    }

    const submitForm: (e:form)=> void =async (e)=>{
        e.preventDefault()
        if(formType === "Sign Up")
            { 
        if(pass.current?.value != confirmPass.current?.value){
            return resetLog("passwords do not mtch please try again")
        }
        const user = {name:firstName, password: pass.current?.value, email}
        const response = await createUser(user).unwrap
        if (isSuccess){
            resetPassword()
            console.log(response)
        }
    }
    
    else {
            const credentials = {email, password: pass.current?.value}
            try {
                const response = await logIn(credentials).unwrap()
                    resetPassword()
                    console.log(response)
                    dispatch(authUser(response.accessToken))
            } catch (error) {
                console.log(error)
            }

    }}

    return(
        <section className="h-dvh flex-col flex justify-center items-center-safe w-full grad">
            <Alert message={formLog}/>
            <form action="" 
            onSubmit={(e:form)=> submitForm(e)}
            className="flex bg-white flex-col shadow-2xl gap-3 md:w-120 md:p-10 rounded m-3 p-3">
                <h3 className="text-center font-semi-bold text-3xl">{formType === "Sign Up" ? "Create an Account" : "Log Into Your Account"}</h3>
                {
                    formType === "Sign Up"&&
                    <>
                        <label htmlFor="first_name">
                            <p>First Name: {firstName} </p>
                            <input value={firstName} type="text" id="first_name" placeholder="First name" required onChange={(e:any)=>changeName(e)}/>
                        </label>

                        <label htmlFor="Last_name">
                            <p>last name:{lastName}</p>
                            <input type="text" id="last_name" value={lastName} required placeholder="Last name"  onChange= {(e:any)=>changeLast(e)}/>
                        </label>
                    </>
                }

                <label htmlFor="email">
                    <p>Email: {email}</p>
                    <input type="email" value={email} id="email" placeholder="email e.g Example@gmail.com" required onChange={(e:any)=> changeMail(e)} />
                </label>

                <label htmlFor="pass">
                    <p>Password:</p>
                    <input type="password" ref={pass} placeholder="password" required id="pass" />
                </label>
                {
                    formType === "Sign Up" &&
                    <label htmlFor="confirm_pass">
                        <p>Confirm Password:</p>
                        <input type="password" ref={confirmPass} placeholder="Confirm password" required id="confirm_pass" />
                    </label>
                }

                <button type="submit"
                className="bg-blue-500 rounded h-10"
                >{formType === "Sign Up" ? "Create Account" : "Log In"}</button>
                <div onClick={toggleType} className="text-center"> 
                    {
                    formType === "Sign Up" ? <p>Already have an account: <span className="text-blue-400 hover:cursor-pointer">log In</span></p>  : <p>Don`t have an account yet: <span className="text-blue-400 hover:cursor-pointer">Create account</span> </p> 
                    }
                </div>
            </form>
        </section>
    )
}

export default Form