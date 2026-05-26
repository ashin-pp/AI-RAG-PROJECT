import ollama from "ollama";

export async function taskAgent(
  message: string
) {

  const response =
    await ollama.chat({

      model: "llama3.2",

      messages: [

        {
          role: "system",

          content: `
Extract task information
from the user message.

Return ONLY valid JSON.

Format:

{
  "title": "",
  "deadline": ""
}
`,
        },

        {
          role: "user",
          content: message,
        },
      ],

      options: {
        temperature: 0,
      },
    });
const cleaned =
  response.message.content

    .replace(/```json/g, "")

    .replace(/```/g, "")

    .trim();

return JSON.parse(cleaned);
  
}