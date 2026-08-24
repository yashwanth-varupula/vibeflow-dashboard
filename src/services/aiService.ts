import type { GeneratedContent } from "../types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function generateVideoContent(prompt: string): Promise<GeneratedContent> {
  await delay(1200);
  const subject = prompt.replace(/\s+/g, " ").trim() || "an AI education platform";

  return {
    concept: `A concise, premium promotional story for ${subject}, showing the problem, the AI-powered solution, the product experience, and a confident call to action.`,
    script: `What if ${subject.toLowerCase()} could turn complexity into clarity?\\n\\nMeet a smarter way to learn, understand and act with AI.\\n\\nFrom raw information to useful insights, every moment is designed to help people make better decisions.\\n\\nDiscover what is possible with AI-powered education.`,
    scenes: [
      {
        number: 1,
        title: "The Problem",
        description: "Show the audience overwhelmed by information and disconnected educational data.",
        visualPrompt: `Cinematic university environment with educators and students surrounded by complex floating data interfaces, realistic, premium corporate film, ${subject}`,
      },
      {
        number: 2,
        title: "The AI Solution",
        description: "AI organizes the complexity and reveals meaningful patterns.",
        visualPrompt: `Futuristic but believable AI system transforming scattered education data into clean visual insights, elegant motion graphics, blue-hour lighting, ${subject}`,
      },
      {
        number: 3,
        title: "The Experience",
        description: "A clean dashboard presents actionable insights in real time.",
        visualPrompt: `Modern SaaS analytics dashboard on a large display inside a contemporary university, clear charts, human interaction, cinematic product commercial, ${subject}`,
      },
      {
        number: 4,
        title: "Better Decisions",
        description: "University leaders use the insights to make confident decisions.",
        visualPrompt: `University leadership team reviewing clear AI-generated insights together, confident expressions, premium documentary-commercial style, natural light`,
      },
      {
        number: 5,
        title: "Call to Action",
        description: "End with a strong brand moment and invitation to start.",
        visualPrompt: `Minimal premium closing shot with university technology branding, confident people walking through a modern campus, cinematic depth of field, optimistic tone`,
      },
    ],
  };
}