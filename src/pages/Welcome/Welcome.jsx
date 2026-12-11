import { useState } from "react";
import LearnerName from "./LearnerName";
import WelcomeHeader from "./WelcomeHeader";
import SubjectSelector from "./SubjectSelector";
import WelcomeLayout from "./WelcomeLayout";
import GradeSelector from "./GradeSelector";

export default function Welcome(){

    const [stage, setStage] = useState("Welcome")
    const [savedName, setSavedname] = useState("")
    const [selectedSubject, setSelectedSubject] = useState(() =>{
        return localStorage.getItem("subject") || ""})
    const [selectedGrade, setSelectedGrade] = useState(()=> {
        return localStorage.getItem("grade") || ""})

    
    function handleName(name){
        setSavedname( name)
        setStage("subject")
    }
    
    function handleSubject(subject){
        setSelectedSubject(subject)
        setStage("grade")
        localStorage.setItem("subject", subject)
    }

    function handleGrade(grade){
        setSelectedGrade(grade)
        setStage("home")
        localStorage.setItem("grade", grade)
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