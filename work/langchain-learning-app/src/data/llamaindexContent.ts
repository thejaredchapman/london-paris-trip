import { BookOpen, FileText, Database, Search, Bot } from 'lucide-react';
import type { SectionData, ProjectData } from './langchainContent';

export const llamaindexModules: SectionData[] = [
  {
    id: 'llama-intro',
    title: 'Introduction to LlamaIndex',
    icon: BookOpen,
    description: 'A data framework purpose-built for connecting custom data sources to large language models.',
    content: [
      {
        subtitle: 'What is LlamaIndex?',
        text: 'LlamaIndex is a data framework designed for building LLM-powered applications. Unlike general-purpose LLM frameworks, LlamaIndex focuses specifically on the data layer: ingestion, indexing, and querying. It provides the connectors and retrieval strategies needed to feed your private data into an LLM so it can generate accurate, context-aware responses. Whether your data lives in PDFs, databases, APIs, or plain text files, LlamaIndex provides a unified interface to bring it all together.',
      },
      {
        subtitle: 'Core Value Proposition',
        text: '1. Data-First Approach: LlamaIndex treats data as a first-class citizen. Every design decision is oriented around making it easy to ingest, structure, and retrieve your data for LLM consumption.\n2. Seamless Data Connectors: Out-of-the-box loaders (called "Readers") for dozens of data sources — PDFs, Notion, Slack, databases, and more — so you spend less time on data plumbing.\n3. Optimized Retrieval: Advanced indexing structures and retrieval strategies (vector search, keyword search, hybrid) ensure the most relevant context is passed to the LLM, improving answer quality while reducing token costs.',
      }
    ]
  },
  {
    id: 'llama-documents',
    title: 'Documents & Nodes',
    icon: FileText,
    description: 'Understanding how LlamaIndex represents and chunks your raw data for indexing.',
    content: [
      {
        subtitle: 'Document Objects',
        text: 'In LlamaIndex, a Document is the container for your raw source data. It wraps the original text along with optional metadata (such as the file name, creation date, or any custom key-value pairs you attach). Documents are the starting point of every LlamaIndex pipeline — you load or create them first, and then the framework processes them downstream. You can create Documents manually from strings or load them automatically using one of the built-in data readers.',
      },
      {
        subtitle: 'Node Objects',
        text: 'Nodes are the atomic units of data in LlamaIndex. When a Document is parsed, it gets split into smaller chunks called Nodes. Each Node inherits metadata from its parent Document and also tracks relationships to other Nodes (previous, next, parent). This relationship graph lets LlamaIndex understand the structure of your data, not just isolated text snippets. Node parsing is configurable — you can control chunk size, overlap, and splitting strategy to optimize for your use case.',
        code: `import { Document, SentenceSplitter } from "llamaindex";\n\n// Create a Document from raw text\nconst document = new Document({ text: "LlamaIndex is a data framework..." });\n\n// Configure a splitter to break the document into Nodes\nconst splitter = new SentenceSplitter({ chunkSize: 512 });\nconst nodes = splitter.getNodesFromDocuments([document]);\n\nconsole.log(nodes.length); // Number of chunks created\nconsole.log(nodes[0].text); // Text content of the first node`,
        language: 'typescript'
      }
    ]
  },
  {
    id: 'llama-indexes',
    title: 'Indexes & Retrievers',
    icon: Database,
    description: 'Organizing your data into efficient structures and querying them for relevant context.',
    content: [
      {
        subtitle: 'What are Indexes?',
        text: 'An Index in LlamaIndex is a data structure built from your Documents and Nodes that is optimized for retrieval by an LLM. Think of it as a specialized lookup table: instead of scanning every piece of data, the index lets you quickly find the most relevant nodes for a given query. LlamaIndex supports several index types — vector-based, keyword-based, tree-structured, and more — each suited to different retrieval patterns.',
      },
      {
        subtitle: 'VectorStoreIndex',
        text: 'The VectorStoreIndex is the most commonly used index type. It works by generating an embedding vector for each Node and storing those vectors in a vector store. When a query comes in, the query itself is also embedded, and the index performs a similarity search to find the Nodes whose vectors are closest to the query vector. This is the foundation of semantic search and Retrieval-Augmented Generation (RAG). By default, LlamaIndex uses an in-memory vector store, but you can plug in external stores like Pinecone, Chroma, or Weaviate.',
      },
      {
        subtitle: 'Retrievers',
        text: 'A Retriever is the interface you use to query an index and get back relevant Nodes. You create a Retriever from an index and configure parameters like similarityTopK (how many results to return). The Retriever handles embedding your query, performing the search, and returning ranked Node results. Retrievers are the building block for more advanced components like Query Engines and Agents.',
        code: `import { VectorStoreIndex, Document } from "llamaindex";\n\n// Create a document and build an index from it\nconst document = new Document({ text: "Your document content here..." });\nconst index = await VectorStoreIndex.fromDocuments([document]);\n\n// Create a retriever that returns the top 3 most similar nodes\nconst retriever = index.asRetriever({ similarityTopK: 3 });\n\n// Retrieve relevant nodes for a query\nconst nodes = await retriever.retrieve("What is the main topic?");\n\nnodes.forEach((nodeWithScore) => {\n  console.log("Score:", nodeWithScore.score);\n  console.log("Text:", nodeWithScore.node.text);\n});`,
        language: 'typescript'
      }
    ]
  },
  {
    id: 'llama-queries',
    title: 'Query Engines',
    icon: Search,
    description: 'Combining retrieval and LLM synthesis to generate complete, natural-language answers.',
    content: [
      {
        subtitle: 'Query Engine Basics',
        text: 'A Query Engine is a higher-level abstraction built on top of a Retriever. While a Retriever just returns relevant Nodes, a Query Engine goes a step further: it takes those retrieved Nodes, passes them to an LLM as context, and synthesizes a coherent natural-language answer. This is the core of a RAG (Retrieval-Augmented Generation) pipeline. Creating a Query Engine from an index is a single method call, making it the fastest way to build a question-answering system over your data.',
      },
      {
        subtitle: 'Response Synthesis',
        text: 'Response synthesis is the process by which the Query Engine combines retrieved context with the LLM to produce a final answer. LlamaIndex supports multiple synthesis strategies:\n- Compact: Stuffs as much context as possible into a single LLM call (fast and cheap).\n- Refine: Iteratively refines the answer by processing one Node at a time (higher quality for large contexts).\n- Tree Summarize: Recursively summarizes groups of Nodes in a tree structure (good for very large result sets).\nChoosing the right strategy depends on your latency requirements and the volume of retrieved context.',
        code: `import { VectorStoreIndex, Document } from "llamaindex";\n\n// Build an index from your knowledge base\nconst document = new Document({ text: "Your knowledge base content..." });\nconst index = await VectorStoreIndex.fromDocuments([document]);\n\n// Create a query engine (uses retriever + LLM synthesis under the hood)\nconst queryEngine = index.asQueryEngine();\n\n// Ask a question — the engine retrieves context and generates an answer\nconst response = await queryEngine.query("Summarize the main points.");\nconsole.log(response.toString());`,
        language: 'typescript'
      }
    ]
  },
  {
    id: 'llama-agents',
    title: 'Agents & Tools',
    icon: Bot,
    description: 'Building autonomous agents that reason, use tools, and leverage your indexed data.',
    content: [
      {
        subtitle: 'LlamaIndex Agents',
        text: 'LlamaIndex Agents combine the reasoning capabilities of LLMs with the data retrieval power of query engines. An agent can decide which tools to call, interpret their results, and chain multiple tool calls together to answer complex questions. The ReActAgent implementation follows the Reason + Act paradigm: the agent thinks about what to do, takes an action (calls a tool), observes the result, and repeats until it has enough information to provide a final answer. You can give agents access to query engines as tools, letting them search your indexed data on demand.',
      },
      {
        subtitle: 'Custom Tools',
        text: 'Tools are the capabilities you give to an agent. LlamaIndex provides FunctionTool, which wraps any TypeScript function into a tool the agent can call. You define the function, give it a name and description (so the LLM knows when to use it), and specify the parameter schema. The agent uses the description to decide when a tool is relevant and the schema to construct valid arguments. You can combine query engine tools with custom function tools to build agents that both search your data and perform computations or API calls.',
        code: `import { OpenAI, FunctionTool, ReActAgent } from "llamaindex";\n\n// Define a custom tool with a typed function and JSON schema\nconst sumTool = FunctionTool.from(\n  ({ a, b }: { a: number; b: number }) => \`\${a + b}\`,\n  {\n    name: "sum",\n    description: "Adds two numbers together and returns the result",\n    parameters: {\n      type: "object",\n      properties: {\n        a: { type: "number", description: "The first number" },\n        b: { type: "number", description: "The second number" }\n      },\n      required: ["a", "b"]\n    }\n  }\n);\n\n// Create an agent with the tool and an LLM\nconst agent = new ReActAgent({\n  tools: [sumTool],\n  llm: new OpenAI({ model: "gpt-4" })\n});\n\n// The agent reasons about the question, decides to use the sum tool, and returns the answer\nconst response = await agent.chat({ message: "What is 5 + 3?" });\nconsole.log(response.toString());`,
        language: 'typescript'
      }
    ]
  }
];

export const llamaindexProjects: ProjectData[] = [
  {
    id: 'llama-proj-1',
    title: 'Document Q&A Pipeline',
    difficulty: 'Beginner',
    description: 'Build a simple RAG pipeline that indexes a collection of documents and answers natural-language questions about their content. This project walks you through the core LlamaIndex workflow: creating Documents, building an index, and querying it with a Query Engine.',
    objectives: [
      'Create Document objects from static text strings representing different knowledge base articles.',
      'Build a VectorStoreIndex from your documents to enable semantic search.',
      'Use index.asQueryEngine() to create a Query Engine and ask questions about your documents.'
    ],
    agnosticDataHint: 'Use static text strings as your documents — for example, const doc1 = new Document({ text: "The solar system consists of..." }). No external data sources or API keys are needed to test the full pipeline.'
  },
  {
    id: 'llama-proj-2',
    title: 'Multi-Document Research Assistant',
    difficulty: 'Intermediate',
    description: 'Build a research assistant that can query across multiple document collections and synthesize answers from different sources. This project introduces you to advanced query strategies like SubQuestionQueryEngine, which decomposes complex questions into sub-questions targeted at different indexes.',
    objectives: [
      'Create multiple VectorStoreIndex instances, each representing a different topic or data source.',
      'Use SubQuestionQueryEngine to automatically decompose a complex query into sub-questions routed to the appropriate index.',
      'Compare and synthesize answers from different sources into a unified response.'
    ],
    agnosticDataHint: 'Create 3-4 mock documents on different topics (e.g., "History of Space Exploration", "Marine Biology Basics", "Introduction to Jazz Music"). Each topic gets its own index, simulating a multi-source research environment.'
  },
  {
    id: 'llama-proj-3',
    title: 'RAG Agent with Custom Tools',
    difficulty: 'Advanced',
    description: 'Build an intelligent agent that combines query engine tools (for searching your indexed data) with custom function tools (for computations and lookups). The agent autonomously decides which tools to use based on the user\'s question, demonstrating the full power of LlamaIndex\'s agent framework.',
    objectives: [
      'Create FunctionTool instances for custom operations (e.g., a calculator tool, a date formatter, or a mock API lookup).',
      'Build a ReActAgent that has access to both query engine tools and your custom function tools.',
      'Observe and log the agent\'s reasoning process — watch how it chains Thought, Action, and Observation steps to arrive at a final answer.'
    ],
    agnosticDataHint: 'Use mock data throughout — for example, a FunctionTool that "looks up" employee info from a hardcoded array, and a query engine built on static text documents. No real databases or APIs required.'
  }
];
