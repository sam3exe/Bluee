export default function GradeSelector({handleGrade}){
    return (
        <main className="flex justify-center gap-10">
            <div className="grade_card bg-primary">
                <button onClick={() => handleGrade(10)}>
                    SELECT
                </button>
            </div>
            <div className="grade_card bg-green">
                <button onClick={() => handleGrade(11)}>
                    SELECT
                </button>
            </div>
            <div className="grade_card bg-purple">
                <button onClick={() => handleGrade(12)}>
                    SELECT
                </button>
            </div>
        </main>
    )
}