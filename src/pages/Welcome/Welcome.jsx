import { useState } from "react";
import Bluee from "../../components/mascot/Bluee";
import LearnerName from "./LearnerName";
import WelcomeHeader from "./WelcomeHeader";
import SubjectSelector from "./SubjectSelector";

export default function Welcome(){

    const [stage, setStage] = useState("Welcome")
    const [savedName, setSavedname] = useState("")

    
    function toSubject(name){
        setSavedname( name)
        setStage("subject")
    }

    return(
        <section>
            {stage ==="Welcome" && (

                <main className="pt-6">

                    <Bluee className="
                        hover:scale-110
                        transition
                    "/>

                    <WelcomeHeader
                        word1= "Hi,"
                        word2= "My name is"
                        word3= "Bluee"
                        word4= "What Yours?"
                    />

                    <LearnerName onSubject={toSubject}/>
                </main>
        )}

            {stage === "subject" && (
                <SubjectSelector name= {savedName}/>
            )}
            
        </section>
    )
}