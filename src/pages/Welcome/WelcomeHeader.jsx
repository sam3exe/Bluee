

export default function WelcomeHeader({word1, word2, word3, word4, name}){
    

    return(
        <div className="p-6">
            <div className="flex justify-center items-center">
                <h1 className="
                text-red
                text-5xl
                font-extrabold
                hover:text-purple
                transition
            ">
               {word1} {name}
            </h1>

            <h2 className="
                text-black
                text-4xl
                font-extrabold
                hover:text-green
            ">
              {word2}
                </h2>
            <h2 className="
                text-primary
                text-4xl
                pl-2
                font-extrabold
                hover:text-neutral-600/50
                ">
                {word3}
            </h2>

            </div>
            <div className="flex justify-center">
                <h2 className="
                text-yellow
                text-4xl
                pl-2
                font-extrabold
                hover:text-body
                ">
                {word4}
            </h2>
            </div>
        
        </div>
    )
}