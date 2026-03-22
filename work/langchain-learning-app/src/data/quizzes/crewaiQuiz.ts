import type { ModuleQuiz } from '../quizData';

export const crewaiQuizzes: ModuleQuiz[] = [
  {
    moduleId: 'crew-intro',
    questions: [
      {
        id: 'crew-intro-1',
        question: 'What is CrewAI primarily designed for?',
        options: [
          'Training language models',
          'Orchestrating role-playing AI agents that collaborate on tasks',
          'Building REST APIs',
          'Data visualization',
        ],
        correctIndex: 1,
        explanation: 'CrewAI is a framework for creating teams of AI agents that take on roles and collaborate to accomplish complex tasks.',
      },
      {
        id: 'crew-intro-2',
        question: 'What metaphor does CrewAI use for its agent design?',
        options: [
          'Factory assembly line',
          'A team/crew with defined roles working together',
          'A neural network with layers',
          'A database with tables',
        ],
        correctIndex: 1,
        explanation: 'CrewAI uses the metaphor of a crew or team, where each agent has a specific role, goal, and backstory, collaborating like real team members.',
      },
      {
        id: 'crew-intro-3',
        question: 'Which language does CrewAI primarily support?',
        options: ['JavaScript', 'Python', 'Rust', 'TypeScript'],
        correctIndex: 1,
        explanation: 'CrewAI is a Python-first framework. It does not currently offer official TypeScript or JavaScript support.',
      },
    ],
  },
  {
    moduleId: 'crew-agents',
    questions: [
      {
        id: 'crew-ag-1',
        question: 'What three key attributes define a CrewAI Agent?',
        options: [
          'Name, age, location',
          'Role, goal, and backstory',
          'Input, output, and model',
          'Speed, accuracy, and cost',
        ],
        correctIndex: 1,
        explanation: 'Each CrewAI Agent is defined by its role (what it does), goal (what it aims to achieve), and backstory (context that shapes its behavior).',
      },
      {
        id: 'crew-ag-2',
        question: 'What does the allow_delegation parameter control?',
        options: [
          'Whether the agent can access the internet',
          'Whether the agent can ask other agents to help with its tasks',
          'Whether the agent can modify files',
          'Whether the agent uses a specific LLM',
        ],
        correctIndex: 1,
        explanation: 'When allow_delegation=True, an agent can delegate subtasks to other agents in the crew. When False, the agent must complete its work independently.',
      },
      {
        id: 'crew-ag-3',
        question: 'Why does a CrewAI Agent have a "backstory"?',
        options: [
          'For entertainment purposes only',
          'To provide context that shapes the agent\'s behavior and expertise',
          'To store its conversation history',
          'To define its API credentials',
        ],
        correctIndex: 1,
        explanation: 'The backstory provides rich context that helps the LLM understand the agent\'s expertise, perspective, and approach to tasks, leading to more relevant outputs.',
      },
    ],
  },
  {
    moduleId: 'crew-tasks',
    questions: [
      {
        id: 'crew-task-1',
        question: 'What must every CrewAI Task specify?',
        options: [
          'A database connection and API key',
          'A description, expected output, and assigned agent',
          'A timeout and retry count',
          'A programming language and framework',
        ],
        correctIndex: 1,
        explanation: 'Each Task requires a description (what to do), expected_output (what the result should look like), and an assigned agent (who does the work).',
      },
      {
        id: 'crew-task-2',
        question: 'What is the difference between sequential and hierarchical processes?',
        options: [
          'Sequential is faster, hierarchical is slower',
          'Sequential runs tasks in order; hierarchical has a manager that delegates tasks',
          'They are the same thing with different names',
          'Sequential uses one agent, hierarchical uses multiple',
        ],
        correctIndex: 1,
        explanation: 'In sequential process, tasks execute one after another in order. In hierarchical process, a manager agent coordinates and delegates tasks to other agents.',
      },
      {
        id: 'crew-task-3',
        question: 'What method starts a CrewAI Crew execution?',
        options: ['.run()', '.execute()', '.kickoff()', '.start()'],
        correctIndex: 2,
        explanation: 'The .kickoff() method initiates the crew\'s execution, running all tasks according to the defined process (sequential or hierarchical).',
      },
      {
        id: 'crew-task-4',
        question: 'Can tasks in a crew depend on the output of previous tasks?',
        options: [
          'No, all tasks are independent',
          'Yes, task outputs are automatically passed to subsequent tasks in sequential mode',
          'Only in hierarchical mode',
          'Only if using custom tools',
        ],
        correctIndex: 1,
        explanation: 'In sequential mode, each task\'s output is automatically available as context for the next task, enabling a chain of dependent work.',
      },
    ],
  },
  {
    moduleId: 'crew-tools',
    questions: [
      {
        id: 'crew-tool-1',
        question: 'How do you create a custom tool in CrewAI?',
        options: [
          'By subclassing the BaseTool class only',
          'Using the @tool decorator on a function',
          'By writing a YAML configuration',
          'Custom tools are not supported',
        ],
        correctIndex: 1,
        explanation: 'The @tool decorator is the simplest way to create a custom tool. Just decorate a function with @tool("Tool Name") and provide a docstring description.',
      },
      {
        id: 'crew-tool-2',
        question: 'How does an agent know when to use a specific tool?',
        options: [
          'Tools are always used in order',
          'The agent reads the tool\'s name and description to decide if it\'s relevant',
          'The user manually triggers each tool',
          'Tools are randomly selected',
        ],
        correctIndex: 1,
        explanation: 'Agents use the tool\'s name and description (from the docstring) to reason about which tool is most appropriate for the current subtask.',
      },
      {
        id: 'crew-tool-3',
        question: 'What is a key advantage of CrewAI\'s tool system?',
        options: [
          'Tools can only be used by one agent',
          'Tools can be shared across agents or assigned to specific ones',
          'Tools require no configuration',
          'Tools only work with OpenAI models',
        ],
        correctIndex: 1,
        explanation: 'Tools can be assigned to specific agents via the tools parameter, or shared across the crew, giving flexibility in how capabilities are distributed.',
      },
    ],
  },
];
