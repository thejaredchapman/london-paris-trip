
import { BookOpen, Link, BrainCircuit, Bot, FileText } from 'lucide-react';

export type SectionData = {
  id: string;
  title: string;
  icon: any; // We use Lucide icons
  description: string;
  content: {
    subtitle: string;
    text: string;
    code?: string;
    language?: string;
  }[];
};

export type ProjectData = {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  objectives: string[];
  agnosticDataHint: string;
};

export const langchainModules: SectionData[] = [
  {
    id: 'intro',
    title: 'Introduction to LangChain',
    icon: BookOpen,
    description: 'The definitive framework for developing applications powered by language models.',
    content: [
      {
        subtitle: 'What is LangChain?',
        text: 'LangChain is a framework designed to simplify the creation of applications using large language models (LLMs). As language models become more powerful, the bottleneck shifts from the models themselves to the tooling around them. LangChain provides a standard interface for chains, lots of integrations with other tools, and end-to-end chains for common applications.',
      },
      {
        subtitle: 'Core Value Proposition',
        text: '1. Composability: Components can be easily swapped and chained together.\n2. Context-Awareness: Connect a language model to sources of context (prompt instructions, few shot examples, content to ground its response in).\n3. Reasoning: Rely on a language model to reason (about how to answer based on provided context, what actions to take, etc).',
      }
    ]
  },
  {
    id: 'models-prompts',
    title: 'Models & Prompts',
    icon: FileText,
    description: 'The foundation: defining how to talk to the AI and structuring its instructions.',
    content: [
      {
        subtitle: 'Language Models (LLMs & Chat Models)',
        text: 'LangChain provides a standard interface for two main types of models:\n- LLMs: Text in, text out. (e.g., standard GPT-3 completions)\n- Chat Models: Messages in, message out. These are backed by LLMs but tuned for conversation (e.g., GPT-4, Claude 3).',
        code: `import { ChatOpenAI } from "@langchain/openai";\n\n// Initialize the model (agnostic of specific provider, just standard interface)\nconst model = new ChatOpenAI({\n  temperature: 0.7,\n  modelName: "gpt-4" // Or "claude-3-sonnet", etc.\n});\n\n// Invoke the model directly\nconst response = await model.invoke("Hello, how does LangChain work?");\nconsole.log(response.content);`,
        language: 'typescript'
      },
      {
        subtitle: 'Prompt Templates',
        text: 'Hardcoding prompts is bad practice. Prompt Templates allow you to parameterize your prompts, injecting user input dynamically while keeping the instructions separate.',
        code: `import { PromptTemplate } from "@langchain/core/prompts";\n\n// Define a template with a variable placeholder '{topic}'\nconst prompt = PromptTemplate.fromTemplate(\n  "You are an expert teacher. Explain {topic} to a 5-year-old."\n);\n\n// Format the prompt with actual data\nconst formattedPrompt = await prompt.format({\n  topic: "Quantum Computing"\n});\n// Output: "You are an expert teacher. Explain Quantum Computing to a 5-year-old."`,
        language: 'typescript'
      }
    ]
  },
  {
    id: 'chains',
    title: 'Chains (LCEL)',
    icon: Link,
    description: 'Linking prompts, models, and output parsers together into predictable pipelines.',
    content: [
      {
        subtitle: 'LangChain Expression Language (LCEL)',
        text: 'LCEL is a declarative way to easily compose chains together. It provides a standard interface (Runnable) that allows components to be piped together using the `.pipe()` method. This makes streaming, batching, and async operations work out of the box.',
        code: `import { ChatOpenAI } from "@langchain/openai";\nimport { PromptTemplate } from "@langchain/core/prompts";\nimport { StringOutputParser } from "@langchain/core/output_parsers";\n\nconst prompt = PromptTemplate.fromTemplate("Tell me a joke about {subject}");\nconst model = new ChatOpenAI({});\nconst parser = new StringOutputParser(); // Extracts just the string from the AI message\n\n// The Magic of LCEL: Pipelining components\nconst chain = prompt.pipe(model).pipe(parser);\n\n// Execute the chain\nconst result = await chain.invoke({ subject: "programmers" });\nconsole.log(result); // Outputs a string joke directly!`,
        language: 'typescript'
      },
      {
        subtitle: 'Why Use Chains?',
        text: 'Chains abstract away the boilerplate. Instead of formatting a prompt, awaiting a model, extracting the content, and then parsing it manually, a Chain treats the entire sequence as a single, callable function.'
      }
    ]
  },
  {
    id: 'memory',
    title: 'Memory',
    icon: BrainCircuit,
    description: 'Giving LLMs the ability to remember past interactions in a conversation.',
    content: [
      {
        subtitle: 'The Stateless Problem',
        text: 'By default, LLMs and Chains are stateless. They treat each incoming query independently. For conversational applications (chatbots), the system needs to remember previous messages to understand context.',
      },
      {
        subtitle: 'Implementing Memory',
        text: 'LangChain handles memory by automatically injecting past conversational history into the prompt before passing it to the model. You can store memory in-memory (RAM), or external databases (Redis, Postgres).',
        code: `import { BufferMemory } from "langchain/memory";\nimport { ConversationChain } from "langchain/chains";\nimport { ChatOpenAI } from "@langchain/openai";\n\nconst memory = new BufferMemory(); // Stores history in RAM\nconst model = new ChatOpenAI({});\n\nconst chain = new ConversationChain({ llm: model, memory: memory });\n\nawait chain.invoke({ input: "Hi, my name is Alex." });\n// Model: "Nice to meet you, Alex!"\n\nawait chain.invoke({ input: "What is my name?" });\n// Model reads memory and replies: "Your name is Alex."`,
        language: 'typescript'
      }
    ]
  },
  {
    id: 'agents',
    title: 'Agents & Tools',
    icon: Bot,
    description: 'Empowering LLMs to make decisions, use external tools, and take actions.',
    content: [
      {
        subtitle: 'What is an Agent?',
        text: 'In Chains, a sequence of actions is hardcoded (in code). In Agents, a language model is used as a reasoning engine to determine *which* actions to take and in *what order*.',
      },
      {
        subtitle: 'Tools',
        text: 'Tools are functions that the agent can execute. These can be calculators, search engines, database query runners, or custom APIs.',
        code: `import { AgentExecutor, createReactAgent } from "langchain/agents";\nimport { DynamicTool } from "@langchain/core/tools";\n\n// 1. Define a custom tool (Agnostic data example)\nconst weatherTool = new DynamicTool({\n  name: "Get_Weather",\n  description: "Useful for getting the weather in a specific city.",\n  func: async (city) => { \n    // Mock API call\n    return 'The weather in ' + city + ' is 72 degrees and sunny.'; \n  },\n});\n\nconst tools = [weatherTool];\n\n// 2. Initialize Agent (Code abstracted for brevity - requires prompt & model)\n// const agent = await createReactAgent({ llm, tools, prompt });\n// const executor = new AgentExecutor({ agent, tools });\n\n// 3. Run Agent\n// await executor.invoke({ input: "What should I wear today in Seattle?" });\n// Agent reasons -> Uses Get_Weather("Seattle") -> Observes result -> Recommends clothes.`,
        language: 'typescript'
      }
    ]
  }
];

export const projectIdeas: ProjectData[] = [
  {
    id: 'proj-1',
    title: 'Agnostic Data Summarizer Pipeline',
    difficulty: 'Beginner',
    description: 'Create an LCEL chain that takes a raw text input (e.g., a simulated email or article), extracts key entities, and generates a bulleted summary.',
    objectives: [
      'Implement PromptTemplate with variables {format_style} and {raw_text}.',
      'Use a StringOutputParser to clean the response.',
      'Pipe them together using LCEL (prompt.pipe(model).pipe(parser)).'
    ],
    agnosticDataHint: 'Use static strings like const mockArticle = "In a distant galaxy..." to test. No external APIs needed.'
  },
  {
    id: 'proj-2',
    title: 'Multi-Persona Chatbot',
    difficulty: 'Intermediate',
    description: 'Build a chatbot that can switch personalities dynamically while retaining conversation history.',
    objectives: [
      'Implement BufferMemory to keep track of the chat history.',
      'Use a ChatPromptTemplate with a SystemMessage placeholder for the "Persona" (e.g., "Pirate", "Scientist").',
      'Inject the memory into the chain dynamically.'
    ],
    agnosticDataHint: 'Test by maintaining an array of generic chat objects ( { role: "user", content: "..." } ) in your React state.'
  },
  {
    id: 'proj-3',
    title: 'Agnostic Tool-Calling Agent',
    difficulty: 'Advanced',
    description: 'Create an Agent that has access to two custom Mock Tools: a "Calculator Tool" and a "Database Lookup Tool". The agent must answer user queries by deciding which tool to use.',
    objectives: [
      'Create DynamicTool classes for Math and Lookup.',
      'Initialize an AgentExecutor with the LLM and the tools.',
      'Trace the agent\'s thought process (Thought -> Action -> Observation).'
    ],
    agnosticDataHint: 'The "Database Lookup" tool should just search a hardcoded JSON array in your code (e.g., mockUsers = [{id: 1, name: "Alice", role: "Admin"}]). No real DB required.'
  }
];
