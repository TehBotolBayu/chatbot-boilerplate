import { llm } from "@/lib/llm/model";
import chatSchema from "@/lib/schema/response";
import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";

export async function getAIResponse(serialized, prompt) {
  const memory = serialized.map((msg) => {
    switch (msg.type) {
      case "human":
        return new HumanMessage({ content: msg.content });
      case "ai":
        return new AIMessage({ content: msg.content });
      case "system":
        return new SystemMessage({ content: msg.content });
      default:
        throw new Error("Unknown message type");
    }
  });

  // Create a structured LLM with the Zod schema
  // const structuredLLM = llm.withStructuredOutput(chatSchema);

  // Add a system message to guide the LLM on the expected output format
  const systemPrompt = new SystemMessage({
    content: `You are AI Agent that will help user`
  });

  const response = await llm.invoke([
    systemPrompt,
    ...memory, 
    new HumanMessage(prompt)
  ]);

  // The response should already be validated by the schema
  return response;
}