
const API_URL = "http://127.0.0.1:8000";

export type LearnerRegistration = {
  name: string;
  subject: "Mathematics" | "Physical Sciences";
  grade: number;
};

export type LearnerResponse = LearnerRegistration & {
  id: number;
  created_at: string;
};

type ApiError = {
  detail?: string | { msg: string }[];
};

export async function registerLearner(
  learner: LearnerRegistration
): Promise<LearnerResponse> {
  const response = await fetch(`${API_URL}/learners/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(learner),
  });

  if (!response.ok) {
    let message = "Unable to register learner.";

    try {
      const errorData: ApiError = await response.json();

      if (typeof errorData.detail === "string") {
        message = errorData.detail;
      } else if (Array.isArray(errorData.detail)) {
        message = errorData.detail
          .map((error) => error.msg)
          .join(", ");
      }
    } catch {
      // Keep the default error message if the response isn't JSON.
    }

    throw new Error(message);
  }

  return response.json() as Promise<LearnerResponse>;
}
