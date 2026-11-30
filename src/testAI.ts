// Phase 2 — Verify AI Setup (bun run src/testAI.ts)
//
// TODO:
// 1. Import OpenRouter from "@openrouter/sdk"
// 2. Create a client: new OpenRouter({ apiKey: process.env.API_KEY })
// 3. Send a request using client.responses.send({ responsesRequest: { model, input } })
// 4. Print the response to the console
import { OpenRouter } from "@openrouter/sdk";

async function main() {
  const client = new OpenRouter({ apiKey: process.env.API_KEY });

  const response = await client.responses.send({
    responsesRequest: {
      model: "nvidia/nemotron-3-ultra-550b-a55b:free",
      input: "What is the meaning of life limit answer to 50 words?",
    },
  });

  if (!("output" in response)) {
    throw new Error("Expected a non-streaming response");
  }
  if (response.status !== "completed") {
    throw new Error(
      response.error?.message ?? `Response ended as ${response.status}`,
    );
  }

  const message = response.output.find((item) => item.type === "message");
  console.log(
    message?.content.find((part) => part.type === "output_text")?.text,
  );
}

main().catch(console.error);
