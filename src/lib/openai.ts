interface GenerateCoverLetterParams {
  jobTitle: string;
  jobDescription: string;
  questions: string;
  apiKey: string;
}

export const generateCoverLetterWithAI = async ({
  jobTitle,
  jobDescription,
  questions,
  apiKey,
}: GenerateCoverLetterParams): Promise<string> => {
  const hasGithubMention = 
    jobDescription.toLowerCase().includes('github') || 
    jobDescription.toLowerCase().includes('portfolio') ||
    questions.toLowerCase().includes('github');

  const questionsSection = questions.trim() 
    ? `\n\nClient Questions:\n${questions}`
    : '';

  const githubSection = hasGithubMention 
    ? '\n\nMake sure to mention the GitHub profile: https://github.com/std-1224'
    : '';

  const prompt = `You are a professional freelancer writing a cover letter for an Upwork job application.

Job Title: ${jobTitle}

Job Description:
${jobDescription}
${questionsSection}

Write a professional, human-written cover letter that:
- Sounds natural and conversational, not AI-generated
- Uses common everyday language that real people use
- Starts with exactly: "Hello, 👋"
- Ends with exactly:
"Let's discuss about your project in more detail. I am available to call with you at any time.
I really hope to your response.
Thanks for attention my cover letter.

Thanks"
- Does NOT use any emojis except the 👋 at the start
- Highlights relevant skills and experience from the job description
- Addresses any client questions naturally in the letter
- Is confident but not arrogant
- Shows genuine interest in the project
- Keeps it concise (3-4 paragraphs)
- Format the output as HTML with proper <p> tags for each paragraph
- Each paragraph should be wrapped in <p></p> tags
${githubSection}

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
