interface JobInput {
  jobTitle: string;
  jobDescription: string;
  questions: string;
}

export const generateCoverLetter = ({ jobTitle, jobDescription, questions }: JobInput): string => {
  const hasGithubMention = jobDescription.toLowerCase().includes('github') || 
                           jobDescription.toLowerCase().includes('portfolio') ||
                           questions.toLowerCase().includes('github');

  const skills = extractSkills(jobDescription);
  const experience = craftExperienceSection(jobTitle, jobDescription);
  const questionsResponse = craftQuestionsResponse(questions);

  let coverLetter = `Hello, 👋\n\n`;
  
  coverLetter += `I am excited about the opportunity to work on your ${jobTitle} project. `;
  coverLetter += `With my background in ${skills.join(', ')}, I am confident I can deliver exceptional results that meet your expectations.\n\n`;
  
  coverLetter += experience + '\n\n';
  
  if (questionsResponse) {
    coverLetter += questionsResponse + '\n\n';
  }

  if (hasGithubMention) {
    coverLetter += `You can review my previous work and projects on my GitHub: https://github.com/std-1224\n\n`;
  }

  coverLetter += `Let's discuss about your project in more detail. I am available to call with you at any time.\n`;
  coverLetter += `I really hope to your response.\n`;
  coverLetter += `Thanks for attention my cover letter.\n\n`;
  coverLetter += `Thanks`;

  return coverLetter;
};

const extractSkills = (description: string): string[] => {
  const commonSkills = [
    'React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'Java',
    'web development', 'frontend', 'backend', 'fullstack', 'API',
    'database', 'UI/UX', 'responsive design', 'mobile development',
    'testing', 'deployment', 'cloud services', 'agile'
  ];

  const foundSkills = commonSkills.filter(skill => 
    description.toLowerCase().includes(skill.toLowerCase())
  );

  return foundSkills.length > 0 ? foundSkills.slice(0, 3) : ['web development', 'problem-solving'];
};

const craftExperienceSection = (jobTitle: string, description: string): string => {
  const isComplex = description.length > 500 || 
                    description.toLowerCase().includes('complex') ||
                    description.toLowerCase().includes('advanced');

  if (isComplex) {
    return `Throughout my career, I have successfully handled similar projects that required attention to detail and technical expertise. I understand the complexity of what you need, and I am prepared to tackle the challenges that come with it. My approach focuses on clean code, maintainability, and meeting deadlines without compromising quality.`;
  }

  return `I have worked on numerous projects similar to what you are looking for. My experience allows me to understand your requirements quickly and implement solutions efficiently. I focus on delivering high-quality work that not only meets but exceeds client expectations.`;
};

const craftQuestionsResponse = (questions: string): string => {
  if (!questions || questions.trim().length === 0) {
    return '';
  }

  const questionList = questions.split('\n').filter(q => q.trim().length > 0);
  
  if (questionList.length === 0) {
    return '';
  }

  let response = `Regarding your questions:\n\n`;
  
  questionList.forEach((question, index) => {
    response += `${index + 1}. ${question.trim()}\n`;
    response += `I would be happy to discuss this in detail during our conversation. `;
    response += `Based on my experience, I can provide insights and solutions tailored to your specific needs.\n\n`;
  });

  return response;
};
