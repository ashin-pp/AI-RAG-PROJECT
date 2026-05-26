import ollama from "ollama";

import {
  retrieveSemanticContext,
}
from "./semantic-retrieval.service.js";

export async function generateResponse(
  message: string
) {

  const matchedDocs =
    await retrieveSemanticContext(message);

  console.log("MATCHED DOCS:", matchedDocs);

  // No context found
  if (matchedDocs.length === 0) {
    return "I don't know";
  }

  const context =
    matchedDocs.join("\n");

  console.log("FINAL CONTEXT:", context);

  const response =
    await ollama.chat({

      model: "llama3.2",

      messages: [

        {
          role: "system",

          content: `
Answer using the provided context.

Context:
${context}
`,
        },

        {
          role: "user",
          content: message,
        },
      ],

      options: {
        temperature: 0.1,
      },
    });

  console.log(
    "MODEL RESPONSE:",
    response.message.content
  );

  return response.message.content;
}