
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import LearnerName from "./LearnerName";
import WelcomeHeader from "./WelcomeHeader";
import SubjectSelector, { type Subject } from "./SubjectSelector";
import WelcomeLayout from "./WelcomeLayout";
import GradeSelector from "./GradeSelector";

import {
  registerLearner,
  type LearnerRegistration,
} from "../../services/api";

type Stage = "Welcome" | "subject" | "grade";

export default function Welcome() {
  const navigate = useNavigate();

  const [stage, setStage] = useState<Stage>("Welcome");
  const [savedName, setSavedName] = useState("");
  const [subject, setSubject] = useState<Subject | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationError, setRegistrationError] = useState("");

  function handleName(name: string) {
    setSavedName(name);
    setStage("subject");
  }

  function handleSubject(selectedSubject: Subject) {
    setSubject(selectedSubject);
    setStage("grade");
  }

  async function handleGrade(selectedGrade: number) {
    if (!subject || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setRegistrationError("");

    const registration: LearnerRegistration = {
      name: savedName,
      subject,
      grade: selectedGrade,
    };

    try {
      const learner = await registerLearner(registration);

      console.log("Learner registered:", learner);

      navigate("/");
    } catch (error) {
      if (error instanceof Error) {
        setRegistrationError(error.message);
      } else {
        setRegistrationError("Something went wrong during registration.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section>
      {stage === "Welcome" && (
        <WelcomeLayout
          header={
            <WelcomeHeader
              word1="Hi,"
              word2="My name is"
              word3="Bluee"
              word4="What Yours?"
            />
          }
        >
          <LearnerName handleName={handleName} />
        </WelcomeLayout>
      )}

      {stage === "subject" && (
        <WelcomeLayout
          header={
            <WelcomeHeader
              word1=""
              word2=""
              word3={savedName}
              word4="What do you want to learn?"
            />
          }
        >
          <SubjectSelector handleSubject={handleSubject} />
        </WelcomeLayout>
      )}

      {stage === "grade" && (
        <WelcomeLayout
          header={
            <WelcomeHeader
              word1="Which Grade"
              word2=""
              word3=""
              word4="are you in?"
            />
          }
        >
          <GradeSelector
            handleGrade={handleGrade}
            isSubmitting={isSubmitting}
          />

          {isSubmitting && (
            <p>Registering your account...</p>
          )}

          {registrationError && (
            <p className="text-red-dark" role="alert">
              {registrationError}
            </p>
          )}
        </WelcomeLayout>
      )}
    </section>
  );
}
