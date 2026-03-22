import { BookOpen, UserCog, ListTodo, Wrench } from 'lucide-react';

import type { SectionData, ProjectData } from './langchainContent';

export const crewaiModules: SectionData[] = [
  {
    id: 'crew-intro',
    title: 'Introduction to CrewAI',
    icon: BookOpen,
    description: 'A framework for orchestrating role-playing AI agents that collaborate on complex tasks.',
    content: [
      {
        subtitle: 'What is CrewAI?',
        text: 'CrewAI is a cutting-edge framework for orchestrating role-playing AI agents that collaborate on complex tasks. It allows you to define a team of autonomous agents, each with a specific role, and have them work together to accomplish goals that would be difficult for a single agent. Think of it as assembling a virtual team where each member brings unique expertise to the table.',
      },
      {
        subtitle: 'Core Philosophy',
        text: '1. Role-Based Agent Design: Each agent is defined by a role, goal, and backstory, giving it a clear identity and purpose.\n2. Collaborative Teamwork: Agents collaborate like a real team, passing outputs between each other and building on each other\'s work.\n3. Task Delegation: Work is broken into discrete tasks that are assigned to the most appropriate agent.\n4. Simple API for Complex Workflows: CrewAI provides a clean, intuitive API that abstracts away the complexity of multi-agent orchestration.',
      },
    ],
  },
  {
    id: 'crew-agents',
    title: 'Agents & Roles',
    icon: UserCog,
    description: 'Defining autonomous agents with roles, goals, and backstories to shape their behavior.',
    content: [
      {
        subtitle: 'What is an Agent?',
        text: 'An Agent in CrewAI is an autonomous unit with a role, goal, and backstory. The role defines what the agent does (e.g., "Senior Research Analyst"), the goal defines what it is trying to achieve, and the backstory provides context that shapes its personality and approach. Together, these three properties guide the LLM to behave consistently as that character throughout the workflow.',
      },
      {
        subtitle: 'Defining Agents',
        text: 'When defining an agent, you assign it a role (job title), a goal (what it should accomplish), a backstory (context and personality), and an LLM to power it. You can also configure options like verbose logging and whether the agent is allowed to delegate work to other agents. This role-based design is what makes CrewAI agents predictable and specialized.',
        code: `from crewai import Agent

researcher = Agent(
    role="Senior Research Analyst",
    goal="Find and analyze the latest trends in AI technology",
    backstory="You are a veteran researcher with 10 years of experience "
              "in analyzing technology trends and writing comprehensive reports.",
    verbose=True,
    allow_delegation=False,
)

writer = Agent(
    role="Technical Content Writer",
    goal="Write clear, engaging articles about AI topics",
    backstory="You are a skilled technical writer who excels at making "
              "complex topics accessible to a broad audience.",
    verbose=True,
    allow_delegation=False,
)`,
        language: 'python',
      },
    ],
  },
  {
    id: 'crew-tasks',
    title: 'Tasks & Processes',
    icon: ListTodo,
    description: 'Defining work assignments and controlling how agents execute them together.',
    content: [
      {
        subtitle: 'What is a Task?',
        text: 'A Task in CrewAI is a specific assignment with a description, an expected output, and an assigned agent. The description tells the agent what to do, the expected_output sets the quality bar and format for the result, and the agent field determines who is responsible. Tasks are the building blocks of your crew\'s workflow.',
      },
      {
        subtitle: 'Process Types',
        text: 'CrewAI supports different process types that control how tasks are executed:\n- Sequential: Tasks run in order, one after the other. The output of one task is automatically passed as context to the next. This is ideal for pipelines where each step builds on the previous one.\n- Hierarchical: A manager agent is automatically created to delegate tasks, validate results, and coordinate the team. This is useful when you need dynamic decision-making about task order and assignment.',
      },
      {
        subtitle: 'Crew Assembly',
        text: 'A Crew is the top-level object that brings everything together. You pass it a list of agents, a list of tasks, and a process type. When you call crew.kickoff(), CrewAI orchestrates the entire workflow: assigning tasks to agents, passing context between them, and collecting the final result.',
        code: `from crewai import Agent, Task, Crew, Process

# Define agents
researcher = Agent(
    role="Researcher",
    goal="Research the topic thoroughly",
    backstory="Expert researcher with analytical skills.",
)

writer = Agent(
    role="Writer",
    goal="Write a compelling summary",
    backstory="Skilled writer who creates engaging content.",
)

# Define tasks
research_task = Task(
    description="Research the latest developments in {topic}.",
    expected_output="A detailed report with key findings.",
    agent=researcher,
)

write_task = Task(
    description="Write a summary article based on the research.",
    expected_output="A well-written article of ~200 words.",
    agent=writer,
)

# Assemble the crew
crew = Crew(
    agents=[researcher, writer],
    tasks=[research_task, write_task],
    process=Process.sequential,
    verbose=True,
)

result = crew.kickoff(inputs={"topic": "AI Agents"})
print(result)`,
        language: 'python',
      },
    ],
  },
  {
    id: 'crew-tools',
    title: 'Tools & Integration',
    icon: Wrench,
    description: 'Equipping agents with custom tools and external capabilities to extend their reach.',
    content: [
      {
        subtitle: 'What are Tools?',
        text: 'Tools are capabilities you give agents so they can interact with the outside world. A tool might let an agent search the web, read a file, call an API, query a database, or perform calculations. Without tools, agents can only reason with the knowledge baked into their LLM. With tools, they become capable of taking real actions and retrieving live information.',
      },
      {
        subtitle: 'Built-in Tools',
        text: 'CrewAI ships with a collection of ready-to-use tools:\n- SerperDevTool: Perform Google searches using the Serper API.\n- FileReadTool: Read and extract content from local files.\n- WebsiteSearchTool: Crawl and search specific websites for information.\nThese tools can be imported and assigned to any agent, instantly giving it new capabilities without writing custom code.',
      },
      {
        subtitle: 'Custom Tools',
        text: 'You can create your own tools using the @tool decorator. Simply define a function, decorate it with @tool and a name, add a docstring describing what it does, and return a string result. CrewAI will automatically make the tool available to any agent you assign it to. The agent reads the tool\'s name and docstring to decide when and how to use it.',
        code: `from crewai import Agent, Task, Crew
from crewai.tools import tool

@tool("Search Database")
def search_database(query: str) -> str:
    """Search the internal database for relevant information."""
    # Mock database search
    mock_data = {
        "ai": "AI is transforming industries worldwide.",
        "python": "Python is the most popular language for AI.",
        "agents": "AI agents can autonomously complete complex tasks.",
    }
    for key, value in mock_data.items():
        if key in query.lower():
            return value
    return "No results found."

# Agent with custom tool
researcher = Agent(
    role="Database Researcher",
    goal="Find information from the internal database",
    backstory="You have access to the company database.",
    tools=[search_database],
)

task = Task(
    description="Find what our database says about AI agents.",
    expected_output="Summary of database findings.",
    agent=researcher,
)

crew = Crew(agents=[researcher], tasks=[task])
result = crew.kickoff()`,
        language: 'python',
      },
    ],
  },
];

export const crewaiProjects: ProjectData[] = [
  {
    id: 'crew-proj-1',
    title: 'Research & Report Crew',
    difficulty: 'Beginner',
    description: 'Build a 2-agent crew where a researcher gathers information and a writer produces a polished report. The agents work sequentially, with the writer building on the researcher\'s output.',
    objectives: [
      'Define Agent roles with detailed backstories that shape behavior.',
      'Create sequential Tasks with clear descriptions and expected outputs.',
      'Assemble and run a Crew using Process.sequential.',
    ],
    agnosticDataHint: 'Use mock research data instead of real APIs. Hardcode sample findings as strings the researcher "discovers" so you can test the full pipeline without external dependencies.',
  },
  {
    id: 'crew-proj-2',
    title: 'Multi-Agent Content Pipeline',
    difficulty: 'Intermediate',
    description: 'Build a 3-agent pipeline with a researcher, writer, and editor. The researcher gathers facts, the writer drafts content, and the editor polishes the final output with feedback.',
    objectives: [
      'Chain 3 tasks with output dependencies so each builds on the last.',
      'Implement a hierarchical process where a manager coordinates the team.',
      'Handle task delegation between agents for review and revision.',
    ],
    agnosticDataHint: 'Each agent can use hardcoded "knowledge" in their backstory. For example, give the researcher a backstory that includes specific facts it should "find" during research.',
  },
  {
    id: 'crew-proj-3',
    title: 'Tool-Equipped Agent Team',
    difficulty: 'Advanced',
    description: 'Build a crew with custom tools for database lookup, calculation, and web search (mocked). Each agent is equipped with the right tools for its specialty, and the crew routes queries to the best agent.',
    objectives: [
      'Create custom @tool functions for database search, math, and web lookup.',
      'Assign tools to specific agents based on their roles and expertise.',
      'Build a crew that routes queries to the right agent based on the task.',
    ],
    agnosticDataHint: 'Mock all external tool responses with static data. For example, the database tool returns from a hardcoded dictionary, the calculator evaluates simple expressions, and the web search returns predefined results.',
  },
];
