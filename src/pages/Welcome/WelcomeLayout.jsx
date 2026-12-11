import { useRef } from "react"
import Bluee from "../../components/mascot/Bluee"
import gsap from "gsap"

export default function WelcomeLayout({children, header}){

    const blueeRef = useRef(null)
    function handleMouseEnter(){
        gsap.to(blueeRef.current,{
            y: -5,
            duration: 0.4
        })
    }

    function handleMouseLeave(){
        gsap.to(blueeRef.current,{
            y: 0,
            duration: 0.4
        })
    }

    return(
        <main className="pt-5">

            {/*<Bluee className="
                hover:scale-110
                transition
            "/>*/}
            <Bluee 
            ref={blueeRef} 
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            />

            {header}
            {children}

        </main>
    )
}