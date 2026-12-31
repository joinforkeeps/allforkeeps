export type AssessmentQuestion =
  | {
      id: string;
      prompt: string;
      responseType: "single-choice";
      options: readonly string[];
    }
  | {
      id: string;
      prompt: string;
      responseType: "rating";
      min: number;
      max: number;
      lowLabel: string;
      highLabel: string;
    };

export const assessmentQuestions = [
  {
    id: "workflow-goal",
    prompt: "How clearly can your team describe the main workflow to improve?",
    responseType: "single-choice",
    options: [
      "Very clearly",
      "Mostly clearly",
      "Somewhat unclear",
      "Not clear yet",
    ],
  },
  {
    id: "process-documentation",
    prompt: "How would you rate the current process documentation?",
    responseType: "single-choice",
    options: [
      "Complete and current",
      "Mostly current",
      "Some notes exist",
      "No documentation",
    ],
  },
  {
    id: "data-access",
    prompt: "How ready is the team to review its data and access rules?",
    responseType: "single-choice",
    options: [
      "Ready now",
      "Ready with a short plan",
      "Needs more discussion",
      "Not ready",
    ],
  },
  {
    id: "decision-authority",
    prompt: "How clear is the decision-making authority for this work?",
    responseType: "single-choice",
    options: [
      "One confirmed decision-maker",
      "Decision-makers are identified",
      "Still being confirmed",
      "No decision owner",
    ],
  },
  {
    id: "target-date",
    prompt: "When does the team need a first useful result?",
    responseType: "single-choice",
    options: [
      "Within three months",
      "Within six months",
      "Within twelve months",
      "No target date",
    ],
  },
  {
    id: "staff-time",
    prompt: "How much staff time can the team set aside each week?",
    responseType: "single-choice",
    options: [
      "More than four hours",
      "Two to four hours",
      "Up to two hours",
      "No time is available",
    ],
  },
  {
    id: "exports-backups",
    prompt: "How ready are exports and backups for the current system?",
    responseType: "single-choice",
    options: [
      "Tested and documented",
      "Available but not tested",
      "Not sure",
      "No export or backup plan",
    ],
  },
  {
    id: "tool-costs",
    prompt: "How clear are the full costs of the current tools?",
    responseType: "single-choice",
    options: [
      "Known, including staff time",
      "Most costs are known",
      "Only subscription costs are known",
      "Costs are not tracked",
    ],
  },
  {
    id: "open-source-interest",
    prompt: "How interested is the team in evaluating open-source options?",
    responseType: "rating",
    min: 1,
    max: 5,
    lowLabel: "Cold, not interested",
    highLabel: "Hot, ready to evaluate",
  },
  {
    id: "maintenance",
    prompt: "How prepared is the team to maintain a chosen setup?",
    responseType: "single-choice",
    options: [
      "A maintainer and handover plan are identified",
      "A maintainer is identified",
      "Support needs are still unclear",
      "No maintainer is available",
    ],
  },
] as const satisfies readonly AssessmentQuestion[];

export const assessmentQuestionsForCopy = assessmentQuestions
  .map((question: AssessmentQuestion, index: number) => {
    const heading = `${index + 1}) ${question.prompt}`;

    if (question.responseType === "rating") {
      return [
        heading,
        "Question type: Rating scale",
        `Scale: ${question.min} to ${question.max}`,
        `${question.min} = ${question.lowLabel}`,
        `${question.max} = ${question.highLabel}`,
      ].join("\n");
    }

    return [
      heading,
      "Question type: Single-select multiple choice",
      ...question.options.map(
        (option: string, optionIndex: number) =>
          `${optionIndex + 1}) ${option}`,
      ),
    ].join("\n");
  })
  .join("\n\n");
