
type GradeSelectorProps = {
  handleGrade: (grade: number) => void;
  isSubmitting: boolean;
};

export default function GradeSelector({
  handleGrade,
  isSubmitting,
}: GradeSelectorProps) {
  return (
    <main className="flex justify-center gap-10">
      <div className="grade_card bg-primary">
        <button
          disabled={isSubmitting}
          onClick={() => handleGrade(10)}
        >
          SELECT
        </button>
      </div>

      <div className="grade_card bg-green">
        <button
          disabled={isSubmitting}
          onClick={() => handleGrade(11)}
        >
          SELECT
        </button>
      </div>

      <div className="grade_card bg-purple">
        <button
          disabled={isSubmitting}
          onClick={() => handleGrade(12)}
        >
          SELECT
        </button>
      </div>
    </main>
  );
}
