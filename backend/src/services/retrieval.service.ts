import { documents } from "../data/context.js";

export function retrieveRelevantContext(
  query: string
) {

  const lowerQuery = query.toLowerCase();

  const queryWords =
    lowerQuery
      .split(" ")
      .filter(
        (word) =>
          word.length > 2
      );

  const matchedDocs = documents.filter(
    (doc) => {

      const lowerDoc =
        doc.toLowerCase();

      return queryWords.some(
        (word) =>
          lowerDoc.includes(word)
      );
    }
  );

  return matchedDocs;
}