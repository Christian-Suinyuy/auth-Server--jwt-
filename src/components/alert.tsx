import { useEffect, useState } from "react";

type alertProps ={
    message:string;
}

const Alert: React.FC<alertProps> = ({message})=>{
    const [progress, setProgress] = useState <number>(0)
    const [tmessage, setmessage] = useState< string> (message)
    useEffect(()=>{
            setmessage(()=>message)
            setProgress(0)
        },[message])

        useEffect(()=>{
            if (!(!message)){
            const intervalId= setInterval(()=>{
                setProgress((p:number)=>{
                    if (p >= 100){
                        clearInterval(intervalId)
                        setmessage("")
                    }
                    return p + 1
                })
            }, 90)
        }
        },[message])
    return (
        <section 
        className={`absolute flex flex-col w-3/4 ${!tmessage ? "hidden": "flex"} items-center-safe justify-center z-20 shadow-2xl top-15
         bg-amber-50 h-auto gap-4 p-6 text-red-500 rounded border-gray-100`}>
            <p>{message}</p>
            <div className="w-full h-3 bg-gray-200 rounded">
                <div className="h-full bg-blue-500 transition-all duration-300 rounded-2xl"
                style={{width: `${progress}%`}}>

                </div>
            </div>
        </section>
    )
}

export default Alert