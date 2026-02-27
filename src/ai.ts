import { googleAI } from "@genkit-ai/google-genai";
import { genkit } from "genkit/beta";

const ai = genkit({
  plugins: [googleAI()],
  model: googleAI.model("gemini-3-flash-preview"),
});

export default ai;
