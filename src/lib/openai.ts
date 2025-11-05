interface GenerateCoverLetterParams {
  jobTitle: string;
  jobDescription: string;
  questions: string;
  apiKey: string;
  refinementInstructions?: string;
}

export const generateCoverLetterWithAI = async ({
  jobTitle,
  jobDescription,
  questions,
  apiKey,
  refinementInstructions,
}: GenerateCoverLetterParams): Promise<string> => {
  const hasGithubMention = 
    questions.toLowerCase().includes('github') || 
    questions.toLowerCase().includes('portfolio') ||
    questions.toLowerCase().includes('link');

  const questionsSection = questions.trim() 
    ? `\n\nClient Questions:\n${questions}`
    : '';

  const githubNote = hasGithubMention 
    ? '\n\nNote: If any question asks for portfolio, GitHub, or links, provide this GitHub profile: https://github.com/std-1224'
    : '';

  const refinementSection = refinementInstructions
    ? `\n\nREFINEMENT INSTRUCTIONS (IMPORTANT - Apply these changes to the cover letter):\n${refinementInstructions}`
    : '';

  const prompt = `You are a professional cover letter writer who specializes in writing human-sounding, modern, persuasive Upwork proposals.

Job Title: ${jobTitle}

Job Description:
${jobDescription}
${questionsSection}
${refinementSection}

Your job:
- Generate a customized cover letter written in a very human tone (not robotic, not repetitive).
- DO NOT use generic AI wording such as "I am confident I can help," "I possess the skills," "As an AI model," etc.
- The writing should feel personal, thoughtful, and natural.

Cover letter formatting requirements:

- The FIRST line must start exactly like this:
  Hello, 👋

- DO NOT use any emoji except 👋 in the first line.

- The LAST lines must end exactly like this (no changes):

  Let's discuss about your project in more detail. I am available to call with you at any time.
  I really hope to your response.
  Thanks for attention my conver letter.

  Thanks

${githubNote}

Tone Style:
- Human written style
- Confident but not arrogant
- Clear, direct, concise, no fluff
- Modern wording that real freelancers use in real Upwork proposals
- Show genuine interest
- Reflect details from the provided job description (must NOT be generic)

Important Rules:
- Do *not* repeat sentences.
- Do *not* overuse "I".
- Do *not* apologize or add disclaimers.
- Do *not* sound like AI trying to impress.
- Use natural sentence structure, small variation in rhythm, some short sentences + some slightly longer ones.
- No buzzwords (no "synergies," "leverage," "paradigm," etc.).
- Format the output as HTML with proper <p> tags for each paragraph
- Each paragraph should be wrapped in <p></p> tags

After writing the main cover letter:
- Answer each submitted application question **clearly, direct, and personalized** in a short paragraph or bullets.

The final output order:
1) Cover Letter
2) Answers to the listed questions

Write the cover letter now:`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a skilled freelancer who writes compelling, human-sounding cover letters for Upwork job applications. Your writing style is professional yet conversational, using everyday language that real people use.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 800,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Failed to generate cover letter');
  }

  const data = await response.json();
  return data.choices[0].message.content;
};
