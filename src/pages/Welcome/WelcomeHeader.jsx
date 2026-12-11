import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef } from "react"

export default function WelcomeHeader({word1, word2, word3, word4, name}){
    const containerRef = useRef(null)

    function handleMouseEnter(event){
        gsap.to(event.currentTarget, {
            scale: 1.1,
            duration: 0.4,
            ease: "power1.inOut",
            overwrite: "auto"
        })
    }

    function handleMouseLeave(event){
        gsap.to(event.currentTarget, {
            scale: 1,
            duration: 0.4,
            overwrite:"auto"
        })
    }

    useGSAP(() =>{
        gsap.to(".wordYellow", {
            scale: 1.2,
            duration: 1.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "50% 50%",
        })
        
    })
    
    return(
        <div ref={containerRef} className="p-4">
            <h1 className="flex flex-col justify-center items-center">
                <div>
                    <span className="
                    inline-block
                    wordRed
                    text-red
                    text-5xl
                    font-extrabold
                    hover:text-purple
                    transition
                    "
                    onMouseEnter={handleMouseEnter} 
                    onMouseLeave={handleMouseLeave}
                    >
                        {word1}{name}
                    </span>

                    <span className="
                    inline-block
                    word
                    wordBlack
                    text-black
                    text-4xl
                    font-extrabold
                    hover:text-green
                    "
                    onMouseEnter={handleMouseEnter} 
                    onMouseLeave={handleMouseLeave}
                    >
                        {word2}
                    </span>

                    <span className="
                    inline-block
                    word
                    wordBlue
                    text-primary
                    text-4xl
                    pl-2
                    font-extrabold
                    hover:text-neutral-600/50
                    "
                    onMouseEnter={handleMouseEnter} 
                    onMouseLeave={handleMouseLeave}
                    >
                        {word3}
                    </span>
                </div>

                <div className=" flex justify-center"
                >
                    <span className="
                    inline-block
                    wordYellow
                    text-yellow
                    text-4xl
                    pl-2
                    font-extrabold
                    hover:text-body
                    
                    ">
                        {word4}
                    </span>
                </div>

            </h1> 
    
           </div>
    )
        
      //  </div>
    
}