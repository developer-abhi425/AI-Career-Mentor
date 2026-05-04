function cleanJSON(text: string) {
  return text.replace(/```json/g, "").replace(/```/g, "").trim();
}

async function getGroqCompletion(systemPrompt: string, userPrompt: string, isJson = true) {
  const response = await fetch("/api/ai/completion", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      systemPrompt,
      userPrompt,
      isJson
    }),
  });

  if (!response.ok) {
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const errorData = await response.json();
      throw new Error(errorData.error || "AI generation failed");
    } else {
      const text = await response.text();
      console.error("AI Proxy returned non-JSON error:", text);
      throw new Error(`AI Proxy error (${response.status}): Please check if your account has a valid GROQ_API_KEY in Settings.`);
    }
  }

  const data = await response.json();
  return data.content || "";
}

function tryParseJSON(text: string, context: string) {
  try {
    return JSON.parse(cleanJSON(text));
  } catch (error) {
    console.error(`Failed to parse JSON for ${context}. Raw text:`, text);
    throw new Error(`Invalid AI response format for ${context}`);
  }
}

export async function generateJobRequirements(targetRole: string) {
  const systemPrompt = `You are a senior recruiter and technical talent architect. 
  Generate a comprehensive list of requirements for the specified job role.
  Crucially: The 'items' in each category should be short, specific technologies or skills (e.g., "React", "Node.js", "Docker", "Git") rather than long sentences.
  The output MUST be a JSON object with:
  - title: "Requirement Analysis for ${targetRole}"
  - description: A brief summary of what companies look for in this role.
  - categories: An array of objects { 
      categoryName: string (e.g., Frontend Frameworks, Backend Languages, Infrastructure), 
      items: string[] (specific requirements/technologies) 
    }
  - expectedSalary: "Range (e.g., $80k - $120k)"`;

  const userPrompt = `Analyze the current industry standard requirements for a '${targetRole}' position.`;

  const result = await getGroqCompletion(systemPrompt, userPrompt);
  return tryParseJSON(result, "Job Requirements");
}

export async function generateRoadmap(targetRole: string, currentSkills: string[], accuracy?: number) {
  const isTeaching = targetRole.toLowerCase().includes('teacher') || targetRole.toLowerCase().includes('professor');
  
  const systemPrompt = `You are an expert career architect ${isTeaching ? 'specializing in academic excellence and pedagogy' : ''}. Generate a detailed learning path.
  The roadmap should skip basic/fundamental topics if they match the user's current skills.
  The output MUST be a JSON object with:
  - title: A catchy title
  - description: A brief encouraging overview
  - steps: An array of objects { title, topics: string[], estimatedTime: string }`;

  const userPrompt = `Generate a personalized learning roadmap for a ${isTeaching ? 'teacher/professor' : 'student'} aiming for a '${targetRole}' position. 
  ${isTeaching ? `The goal is to master teaching methodology, curriculum design, and deep technical expertise in: ${currentSkills.join(", ")}.` : `They currently know or have exposure to: ${currentSkills.join(", ")}.`}
  ${accuracy !== undefined ? `In a recent assessment, they scored ${accuracy}% accuracy on these skills.` : ""}
  
  CRITICAL LOGIC:
  - If accuracy is <= 80% (or unknown): Include the current skills in the roadmap as "Revision & Academic Deep-Dive" modules before moving to teaching methods.`;

  const result = await getGroqCompletion(systemPrompt, userPrompt);
  return tryParseJSON(result, "Roadmap");
}

export async function generateAssessment(role: string, level: 'short' | 'major' | 'skills_mastery', skills: string[]) {
  const isTeaching = role.toLowerCase().includes('teacher') || role.toLowerCase().includes('professor');
  const count = level === 'short' ? 5 : (level === 'skills_mastery' ? 10 : 15);
  const skillsList = skills.length > 0 ? skills.join(", ") : "general industry standards for " + role;

  const systemPrompt = `You are a technical interviewer at a top tech company. 
  Generate challenging technical questions that verify real-world expertise.
  The output MUST be a JSON object containing a "questions" array:
  {
    "questions": [
      {
        "question": string,
        "options": string[] (exactly 4 options),
        "correctAnswer": string (must match one of the options exactly)
      }
    ]
  }`;

  const userPrompt = `Generate ${count} technical multiple-choice questions for a '${role}' position.
  ${level === 'skills_mastery' 
    ? `FOCUS EXCLUSIVELY on these specific skills: ${skillsList}. Do not ask questions outside of these technologies. ${isTeaching ? 'Include questions about theoretical foundations, common student misconceptions, and complex concepts in these areas.' : ''}`
    : `Focus the questions on these technologies while covering general role requirements: ${skillsList}.`}
  Mix difficulties from Easy to Hard.`;

  const result = await getGroqCompletion(systemPrompt, userPrompt);
  const parsed = tryParseJSON(result, "Assessment Questions");
  return parsed.questions || parsed; // Handle potential wrapping
}

export async function analyzePerformance(score: number, questions: any[], answers: any[]) {
  const safeQuestions = Array.isArray(questions) ? questions : [];
  
  const systemPrompt = `Based on the assessment results, identify specific strengths, weaknesses, and clear improvement areas.
  Return a JSON object: { 
    strengths: string[], 
    weaknesses: string[], 
    improvementAreas: string[],
    action: "resume" | "review" 
  }.
  The 'action' field MUST be "resume" if score percentage is >= 70%, otherwise "review".
  Include at least 3 bullet points for each list.`;

  const userPrompt = `Analyze this technical assessment for a candidate.
  Total Score: ${score}/${safeQuestions.length}.
  Questions and Student Answers: ${JSON.stringify(safeQuestions.map((q, i) => ({ 
    q: q?.question || 'Unknown Question', 
    a: answers[i] || 'No Answer', 
    correct: q?.correctAnswer || 'Unknown'
  })))}`;

  const result = await getGroqCompletion(systemPrompt, userPrompt);
  return tryParseJSON(result, "Performance Analysis");
}

export async function improveResumeContent(userData: any) {
  const systemPrompt = `Optimize the user's data for an ATS-friendly resume.
  Provide the response as a JSON object:
  {
    "Summary": "3-4 sentence professional summary.",
    "Skills": "Technical and soft skills separated by commas.",
    "Experience": [
      {
        "role": "Job Title/Project Name",
        "organization": "Company",
        "duration": "Dates",
        "location": "City",
        "responsibilities": ["Bullet point 1", "Bullet point 2"]
      }
    ]
  }
  Ensure at least 2-3 items in Experience.`;

  const userPrompt = `Rewrite and optimize the following professional data for a highly professional, ATS-friendly resume targeting the role of '${userData.targetRole}'.
  User Data: ${JSON.stringify(userData)}`;

  const result = await getGroqCompletion(systemPrompt, userPrompt);
  return tryParseJSON(result, "Resume Optimization");
}

