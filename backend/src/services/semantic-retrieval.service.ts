import { documents } from "../data/context.js";
import { generateEmbedding } from "./embedding.service.js";
import { cosineSimilarity } from "./similarity.service.js";

export async function   retrieveSemanticContext(query:string){
      const lowerQuery =
    query.toLowerCase();

  // STEP 1 — KEYWORD MATCH FIRST
 const keywordMatch =
  documents.find((doc) =>

    lowerQuery
      .split(" ")
      .some((word) =>

        doc
          .toLowerCase()
          .includes(word)
      )
  );

  if (keywordMatch) {

    console.log(
      "KEYWORD MATCH:",
      keywordMatch
    );

    return [keywordMatch];
  }
    const  queryEmbedding =await generateEmbedding(query)

    let bestMatch="";
    let highestScore=0;
    for(let doc of documents){
        const docEmbedding=await generateEmbedding(doc);

        const score=cosineSimilarity(queryEmbedding,docEmbedding);
        console.log(doc);
        console.log(score);

        if(score>highestScore){
            highestScore=score;
            bestMatch=doc;
        }
    }
    console.log("BEST MATCH:", bestMatch);
        console.log("HIGHEST SCORE:", highestScore);
    if(highestScore<0.3){
        return []
    }
    return [bestMatch]
}