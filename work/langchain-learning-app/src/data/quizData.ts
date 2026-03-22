import { llamaindexQuizzes } from './quizzes/llamaindexQuiz';
import { haystackQuizzes } from './quizzes/haystackQuiz';
import { crewaiQuizzes } from './quizzes/crewaiQuiz';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleQuiz {
  moduleId: string;
  questions: QuizQuestion[];
}

// LangChain quizzes (kept inline for backwards compatibility)
const langchainQuizzes: ModuleQuiz[] = [
  {
    moduleId: 'intro',
    questions: [
      {
        id: 'intro-1',
        question: 'What is the primary purpose of LangChain?',
        options: [
          'To train large language models from scratch',
          'To simplify building applications powered by language models',
          'To replace existing NLP frameworks entirely',
          'To provide cloud hosting for AI models',
        ],
        correctIndex: 1,
        explanation: 'LangChain is a framework designed to simplify the creation of applications using LLMs by providing standard interfaces, integrations, and composable components.',
      },
      {
        id: 'intro-2',
        question: 'Which of these is NOT a core value proposition of LangChain?',
        options: [
          'Composability of components',
          'Context-awareness for grounding responses',
          'Built-in model training capabilities',
          'Reasoning about actions and responses',
        ],
        correctIndex: 2,
        explanation: 'LangChain does not train models. Its core pillars are Composability, Context-Awareness, and Reasoning.',
      },
      {
        id: 'intro-3',
        question: 'What problem does LangChain solve as language models become more powerful?',
        options: [
          'The cost of running models',
          'The tooling bottleneck around models',
          'The size of model weights',
          'The speed of inference',
        ],
        correctIndex: 1,
        explanation: 'As models improve, the bottleneck shifts from model capability to the tooling ecosystem. LangChain addresses this with standard interfaces and integrations.',
      },
    ],
  },
  {
    moduleId: 'models-prompts',
    questions: [
      {
        id: 'mp-1',
        question: 'What is the key difference between LLMs and Chat Models in LangChain?',
        options: [
          'LLMs are faster than Chat Models',
          'LLMs take text in/out, Chat Models take messages in/out',
          'Chat Models cannot use prompts',
          'LLMs only work with OpenAI',
        ],
        correctIndex: 1,
        explanation: 'LLMs follow a "text in, text out" pattern, while Chat Models use "messages in, message out" for conversational interactions.',
      },
      {
        id: 'mp-2',
        question: 'Why should you use Prompt Templates instead of hardcoded strings?',
        options: [
          'They run faster at inference time',
          'They allow parameterizing prompts with dynamic variables',
          'They automatically translate prompts',
          'They compress prompts to use fewer tokens',
        ],
        correctIndex: 1,
        explanation: 'Prompt Templates separate instructions from data, allowing dynamic variable injection while keeping the structure reusable.',
      },
      {
        id: 'mp-3',
        question: 'What does the temperature parameter control?',
        options: [
          'The speed of the API response',
          'The maximum number of tokens generated',
          'The randomness/creativity of the output',
          'The cost per API call',
        ],
        correctIndex: 2,
        explanation: 'Temperature controls output randomness. Lower values produce more deterministic responses, higher values produce more creative output.',
      },
    ],
  },
  {
    moduleId: 'chains',
    questions: [
      {
        id: 'ch-1',
        question: 'What does LCEL stand for?',
        options: [
          'Language Chain Expression Library',
          'LangChain Expression Language',
          'Large Context Embedding Layer',
          'Linked Chain Execution Logic',
        ],
        correctIndex: 1,
        explanation: 'LCEL stands for LangChain Expression Language - a declarative way to compose chains using the .pipe() method.',
      },
      {
        id: 'ch-2',
        question: 'What method connects components in an LCEL pipeline?',
        options: ['.chain()', '.connect()', '.pipe()', '.link()'],
        correctIndex: 2,
        explanation: 'The .pipe() method chains prompt, model, and parser components into a single callable pipeline.',
      },
      {
        id: 'ch-3',
        question: 'What does a StringOutputParser do?',
        options: [
          'Validates that output is valid JSON',
          'Extracts the plain text string from an AI message object',
          'Limits output to a certain number of characters',
          'Translates output to English',
        ],
        correctIndex: 1,
        explanation: 'StringOutputParser extracts the raw string content from the AI model\'s message object, giving you a clean string.',
      },
    ],
  },
  {
    moduleId: 'memory',
    questions: [
      {
        id: 'mem-1',
        question: 'Why do LLMs need a Memory component?',
        options: [
          'To store model weights locally',
          'Because LLMs are stateless and forget previous messages',
          'To speed up inference time',
          'To reduce token costs',
        ],
        correctIndex: 1,
        explanation: 'LLMs treat each query independently. Memory injects conversation history into prompts so the model has context from previous messages.',
      },
      {
        id: 'mem-2',
        question: 'What does BufferMemory store?',
        options: [
          'Model weight checkpoints',
          'API keys and credentials',
          'The full conversation history in RAM',
          'Embeddings of previous queries',
        ],
        correctIndex: 2,
        explanation: 'BufferMemory stores the entire conversation history in RAM and injects it into each new prompt.',
      },
      {
        id: 'mem-3',
        question: 'How does LangChain inject memory into the conversation?',
        options: [
          'By modifying model weights',
          'By automatically adding past history into the prompt before sending',
          'By using a separate API call for context',
          'By caching responses on the server',
        ],
        correctIndex: 1,
        explanation: 'LangChain\'s memory system automatically prepends stored conversation history into the prompt template before sending to the model.',
      },
    ],
  },
  {
    moduleId: 'agents',
    questions: [
      {
        id: 'ag-1',
        question: 'How do Agents differ from Chains?',
        options: [
          'Agents are faster than Chains',
          'Chains hardcode the sequence; Agents let the LLM decide which actions to take',
          'Agents cannot use prompts',
          'Chains require more memory',
        ],
        correctIndex: 1,
        explanation: 'In Chains, the sequence is hardcoded. In Agents, the LLM dynamically decides which tools to use and in what order.',
      },
      {
        id: 'ag-2',
        question: 'What is a Tool in the context of LangChain Agents?',
        options: [
          'A UI component',
          'A function the agent can execute to accomplish tasks',
          'A type of language model',
          'A debugging utility',
        ],
        correctIndex: 1,
        explanation: 'Tools are functions that an Agent can call to interact with external systems - calculators, search engines, databases, APIs, and more.',
      },
      {
        id: 'ag-3',
        question: 'What is the Agent\'s reasoning pattern?',
        options: [
          'Input → Output',
          'Thought → Action → Observation (loop)',
          'Fetch → Parse → Display',
          'Compile → Execute → Return',
        ],
        correctIndex: 1,
        explanation: 'Agents follow a Thought → Action → Observation loop until they have a final answer.',
      },
    ],
  },
];

// All quizzes combined into a single registry
const allQuizzes: ModuleQuiz[] = [
  ...langchainQuizzes,
  ...llamaindexQuizzes,
  ...haystackQuizzes,
  ...crewaiQuizzes,
];

export function getQuizForModule(moduleId: string): ModuleQuiz | undefined {
  return allQuizzes.find(q => q.moduleId === moduleId);
}
