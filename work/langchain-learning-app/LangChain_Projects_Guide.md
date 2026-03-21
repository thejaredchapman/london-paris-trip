# LangChain Example Projects Guide

This guide provides detailed, step-by-step instructions to implement the three LangChain projects. Completing these projects will demonstrate competency in building LLM-powered applications using modern LangChain paradigms (like LCEL, Memory, and Agents) while relying on agnostic, mock data for easy testing.

---

## Project 1: Agnostic Data Summarizer Pipeline (Beginner)

**Goal:** Create an LCEL (LangChain Expression Language) chain that takes raw text, extracts key entities, and generates a formatted summary.

### Objectives
1. Implement a `PromptTemplate` with variables.
2. Use a `StringOutputParser` to cleanly format the response.
3. Pipe components together using LCEL.

### Step-by-Step Instructions

**Step 1: Import Required Modules**
You will need imports from `@langchain/core` and `@langchain/openai` (or your preferred model provider).
```typescript
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
```

**Step 2: Define the Prompt Template**
Create a prompt that instructs the AI on how to summarize the text and extract entities. Use variables for `{format_style}` and `{raw_text}`.
```typescript
const summarizePrompt = PromptTemplate.fromTemplate(
  "You are an expert data analyst. Please summarize the following text in a {format_style} format. Also, extract any key entities.\n\nText: {raw_text}"
);
```

**Step 3: Initialize the Model and Parser**
Set up your LLM and the output parser to convert the raw AI message into a clean string.
```typescript
const model = new ChatOpenAI({ temperature: 0 }); // Low temperature for factual extraction
const parser = new StringOutputParser();
```

**Step 4: Construct the LCEL Pipeline**
Use the `.pipe()` method to connect the prompt, model, and parser into a single, cohesive chain.
```typescript
const summarizerChain = summarizePrompt.pipe(model).pipe(parser);
```

**Step 5: Execute with Mock Data**
Test your pipeline using static strings. No external APIs are needed.
```typescript
async function runSummarizer() {
  const mockArticle = "In a distant galaxy, the starship Enterprise discovered a new planet called Zephyr-9. The crew, led by Captain Nova, found traces of ancient alien technology.";

  const result = await summarizerChain.invoke({
    format_style: "bulleted list",
    raw_text: mockArticle
  });

  console.log("Summary Output:\n", result);
}
// Call runSummarizer() to see the results.
```

---

## Project 2: Multi-Persona Chatbot (Intermediate)

**Goal:** Build a chatbot that can switch personalities dynamically while retaining the history of the conversation.

### Objectives
1. Implement `BufferMemory` to track chat history.
2. Use `ChatPromptTemplate` to inject a dynamic persona.
3. Pass memory dynamically into the conversation.

### Step-by-Step Instructions

**Step 1: Import Required Modules**
```typescript
import { ChatOpenAI } from "@langchain/openai";
import { BufferMemory } from "langchain/memory";
import { ConversationChain } from "langchain/chains";
import {
  ChatPromptTemplate,
  SystemMessagePromptTemplate,
  HumanMessagePromptTemplate,
  MessagesPlaceholder
} from "@langchain/core/prompts";
```

**Step 2: Initialize Memory and Model**
```typescript
const chatModel = new ChatOpenAI({ temperature: 0.7 });
const memory = new BufferMemory({ returnMessages: true, memoryKey: "history" });
```

**Step 3: Create a Dynamic Chat Prompt**
Create a prompt that accepts a `persona` variable and automatically inserts the conversation history.
```typescript
const chatPrompt = ChatPromptTemplate.fromMessages([
  SystemMessagePromptTemplate.fromTemplate("You are a helpful assistant acting as a {persona}."),
  new MessagesPlaceholder("history"),
  HumanMessagePromptTemplate.fromTemplate("{input}")
]);
```

**Step 4: Construct the Conversation Chain**
Combine the prompt, model, and memory.
```typescript
const conversationChain = new ConversationChain({
  llm: chatModel,
  memory: memory,
  prompt: chatPrompt
});
```

**Step 5: Test Switching Personas**
Test the chatbot by talking to it, then changing the persona while expecting it to remember what you said previously.
```typescript
async function runChatbot() {
  // First interaction: Pirate persona
  const response1 = await conversationChain.invoke({
    persona: "grumpy Pirate",
    input: "Hi, my name is Alex and I'm looking for treasure."
  });
  console.log("Pirate:", response1.response);

  // Second interaction: Scientist persona, testing memory
  const response2 = await conversationChain.invoke({
    persona: "logical Scientist",
    input: "Do you remember my name and what I was looking for?"
  });
  console.log("Scientist:", response2.response);
}
```

---

## Project 3: Agnostic Tool-Calling Agent (Advanced)

**Goal:** Create a reasoning Agent equipped with custom tools (a Calculator and a Database Lookup) capable of deciding which tool to use to answer a query.

### Objectives
1. Create `DynamicTool` classes for Math and Lookup.
2. Initialize an Agent Executor.
3. Observe the Agent's Thought -> Action process.

### Step-by-Step Instructions

**Step 1: Import Required Modules**
```typescript
import { ChatOpenAI } from "@langchain/openai";
import { DynamicTool } from "@langchain/core/tools";
import { AgentExecutor, createOpenAIFunctionsAgent } from "langchain/agents";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
```

**Step 2: Define Custom Mock Tools**
Create agnostic tools that don't require actual external databases or APIs.
```typescript
// Tool 1: Database Lookup
const mockUsers = [{ id: 1, name: "Alice", role: "Admin" }, { id: 2, name: "Bob", role: "User" }];
const dbLookupTool = new DynamicTool({
  name: "User_Database_Lookup",
  description: "Use this to find a user's role or ID by searching for their name. Input should be the user's exact name.",
  func: async (name: string) => {
    const user = mockUsers.find(u => u.name.toLowerCase() === name.toLowerCase());
    return user ? JSON.stringify(user) : "User not found.";
  },
});

// Tool 2: Simple Calculator
const calculatorTool = new DynamicTool({
  name: "Simple_Calculator",
  description: "Use this tool to evaluate simple math expressions (e.g., '5 + 5'). Input must be a valid mathematical string.",
  func: async (expression: string) => {
    try {
      // Note: In production, avoid eval(). This is for mock purposes.
      return String(eval(expression));
    } catch (e) {
      return "Invalid expression";
    }
  },
});

const tools = [dbLookupTool, calculatorTool];
```

**Step 3: Setup the Agent Prompt and Model**
```typescript
const agentModel = new ChatOpenAI({ temperature: 0, modelName: "gpt-4" });

const agentPrompt = ChatPromptTemplate.fromMessages([
  ["system", "You are a helpful assistant with access to tools. Use them to answer questions."],
  ["user", "{input}"],
  new MessagesPlaceholder("agent_scratchpad"),
]);
```

**Step 4: Create the Agent and Executor**
```typescript
const agent = await createOpenAIFunctionsAgent({
  llm: agentModel,
  tools: tools,
  prompt: agentPrompt,
});

const agentExecutor = new AgentExecutor({
  agent,
  tools,
  verbose: true // Set to true to trace thought process!
});
```

**Step 5: Test the Agent**
Ask the agent a question that requires it to route to the correct tool.
```typescript
async function runAgent() {
  console.log("Testing DB Lookup Tool...");
  const dbResult = await agentExecutor.invoke({
    input: "What is Alice's role in the database?"
  });
  console.log("DB Agent Result:", dbResult.output);

  console.log("\nTesting Calculator Tool...");
  const mathResult = await agentExecutor.invoke({
    input: "What is 15 multiplied by 4?"
  });
  console.log("Math Agent Result:", mathResult.output);
}
```

---
*Happy coding! These projects will solidify your understanding of Prompts, Models, LCEL, Memory, and Agents in the LangChain ecosystem.*