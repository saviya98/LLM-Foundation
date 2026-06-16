import Anthropic from "@anthropic-ai/sdk";
import readline from "readline";
import "dotenv/config";

const client = new Anthropic();

const messages: { role: "user" | "assistant"; content: string }[] = [];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (q: string) => new Promise<string>((res) => rl.question(q, res));

console.log('Chat started. Type "exit" to quit.\n');

while (true) {
  const userInput = await ask("You: ");
  if (userInput === "exit") break;

  messages.push({ role: "user", content: userInput });

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages,
  });

  const block = response.content[0];
  if (block.type === "text") {
    messages.push({ role: "assistant", content: block.text });
    console.log(`\nClaude: ${block.text}\n`);
  }
}

rl.close();