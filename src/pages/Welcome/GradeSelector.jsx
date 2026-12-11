export default function GradeSelector({handleGrade}){
    return (
        <main className="flex justify-center gap-10">
            <div className="grade_card bg-primary">
                <button onClick={() => handleGrade("Grade 10")}>
                    SELECT
                </button>
            </div>
            <div className="grade_card bg-green">
                <button onClick={() => handleGrade("Grade 11")}>
                    SELECT
                </button>
            </div>
            <div className="grade_card bg-purple">
                <button onClick={() => handleGrade("Grade 12")}>
                    SELECT
                </button>
            </div>
        </main>
    )
}