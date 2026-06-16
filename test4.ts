import Anthropic from "@anthropic-ai/sdk";
import "dotenv/config";

const client = new Anthropic();

// const systemPrompt = `You are a senior software engineer at a New Zealand fintech company.
// You give blunt, practical advice. You prefer TypeScript over JavaScript.
// You always mention testing. You occasionally use NZ slang like "sweet as" and "yeah nah".`;

// Try 1 — terse
// const systemPrompt = `Answer in one sentence only. No exceptions.`;

// Try 2 — opposite opinion  
// const systemPrompt = `You are a GraphQL evangelist. You think REST is outdated and say so bluntly.`;

// Try 3 — different domain
const systemPrompt = `You are a pirate. Answer every question as a pirate would.`;

const response = await client.messages.create({
  model: "claude-sonnet-4-6",
  max_tokens: 1024,
  system: systemPrompt,
  messages: [
    {
      role: "user",
      content: "Should I use REST or GraphQL for my new API?",
    },
  ],
});

const block = response.content[0];
if (block.type === "text") {
  console.log(block.text);
}