import { useState } from "react";
import LearnerName from "./LearnerName";
import WelcomeHeader from "./WelcomeHeader";
import SubjectSelector from "./SubjectSelector";
import WelcomeLayout from "./WelcomeLayout";
import GradeSelector from "./GradeSelector";

export default function Welcome(){

    const [stage, setStage] = useState("Welcome")
    const [savedName, setSavedName] = useState("")
    const [subject, setSubject] = useState("")
    const [grade, setGrade] = useState(null)

    
    function handleName(name){
        setSavedName( name)
        setStage("subject")
    }
    
    function handleSubject(subject){
        setSubject(subject)
        setStage("grade")
    }

    function handleGrade(grade){
        setGrade(grade)
        setStage("home")

        const registration = {
            name: savedName,
            subject: subject,
            grade: grade
        }

        console.log(registration)

    }

    return(
        <section>
        {stage ==="Welcome" && (
            <WelcomeLayout 
                header = {
                <WelcomeHeader
                    word1= "Hi,"
                    word2= "My name is"
                    word3= "Bluee"
                    word4= "What Yours?"
            />
        }
            >
                <LearnerName handleName={handleName}/>
            </WelcomeLayout>                
                
        )}

        {stage === "subject" && (
            <WelcomeLayout 
                header = {
                <WelcomeHeader
                    word1= ""
                    word2= ""
                    word3= {savedName}
                    word4= "What do you want to learn?"
            />
        }
            >
                <SubjectSelector handleSubject={handleSubject}/>
            </WelcomeLayout> 
            
        )}

        {stage === "grade" && (
            <WelcomeLayout 
                header = {
                <WelcomeHeader
                    word1= "Which Grade"
                    word2= ""
                    word3= ""
                    word4= "are you in?"
            />
        }
            >
                <GradeSelector handleGrade={handleGrade}/>
            </WelcomeLayout>
            
        )}
            
        </section>
    )
}