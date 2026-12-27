export type Subject = "Mathematics" | "Physical Sciences";

type SubjectSelectorProps = {
  handleSubject: (subject: Subject) => void;
};

export default function SubjectSelector({
  handleSubject,
}: SubjectSelectorProps) {
  return (
    <main className="flex justify-center gap-10 items-center">
      <div className="bg-primary">
        <h1>Mathematics</h1>
        <button
          onClick={() => handleSubject("Mathematics")}
          type="button"
        >
          continue
        </button>
      </div>

      <div className="bg-green">
        <h1>Physical Sciences</h1>
        <button
          onClick={() => handleSubject("Physical Sciences")}
          type="button"
        >
          continue
        </button>
      </div>
    </main>
  );
}