const formbricksFeedbackOverride =
  import.meta.env.PUBLIC_FORMBRICKS_FEEDBACK_URL?.trim() ||
  import.meta.env.PUBLIC_FORMBRICKS_SURVEY_URL?.trim();

export const publicLinks = {
  siteFeedback:
    formbricksFeedbackOverride ||
    "https://assess.allforkeeps.com/s/cmwyq3ii8000901s0qwro0qzv",
  docuseal: "https://sign.allforkeeps.com",
  discordInvite: "https://discord.gg/KmsPh5h5Fk",
  moneroAddress:
    "42EBcYUcLndSxZbsAE6uB2UYmBUP3p1gBRsGa28RFatjHHRSvKsUGFJRJvcm9hhVDcJuv1ZNbF6ALjbcWW6G8P7U6jVn8Re",
} as const;
