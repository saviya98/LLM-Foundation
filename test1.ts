import Anthropic from "@anthropic-ai/sdk";
import "dotenv/config";

const client = new Anthropic();

const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 100,
    messages: [
        {
            role: "user",
            content: "What is the meaning of life?",
        },
    ],
});

const block = response.content[0];
if (block.type === "text") {
  console.log(block.text);
}