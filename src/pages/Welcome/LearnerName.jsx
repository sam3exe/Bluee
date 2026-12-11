import { useState } from 'react'
import playIcon from '../../assets/play-svgrepo-com.svg'
{/*import SubjectSelector from "./SubjectSelector"*/} 

const NAME_REGEX = /^[A-Za-z\s'-]+$/

export default function LearnerName({handleName}){
    const [error, setError] = useState("")

    const [name, setName] = useState(() => {
        return localStorage.getItem("LearnerName") || ""
    }
    )
    

    function handleSubmit(event){
        event.preventDefault()
        const trimmed = name.trim()

        if (!trimmed){
            setError("Enter your name!")
            return
        }
        if(trimmed.length<3){
            setError("Your name is less than 3 characters")
            return
        }
        if (!NAME_REGEX.test(trimmed)) {
            setError("Use letters only.");
            return
        }
        
        setError("")
        localStorage.setItem("LearnerName", trimmed)
        handleName(trimmed)
    }
    
        return(

           <div className='flex flex-col justify-center items-center pl-8'>

                <form onSubmit={handleSubmit}>
                    <input 
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className='border rounded-full text-center hover:bg-primary hover:scale-103 transition' 
                    placeholder='e.g Thabo'
                    
                    />

              <button
                type="submit"
                className="
                pl-2
                mt-2
                rounded-full
                hover:bg-neutral-100 
                bg-red
                ml-1

                ">
                    <img 
                    src={playIcon}
                    alt="" 
                    className="w-7 h-6  pr-1"
                    />

             </button>
                </form>

                {error && <p className='pt-2 text-red-dark'>{error}</p>}
           </div> 
        )
    }