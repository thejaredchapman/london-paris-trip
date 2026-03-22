import type { ModuleQuiz } from '../quizData';

export const llamaindexQuizzes: ModuleQuiz[] = [
  {
    moduleId: 'llama-intro',
    questions: [
      {
        id: 'li-intro-1',
        question: 'What is the primary focus of LlamaIndex compared to other LLM frameworks?',
        options: [
          'Multi-agent orchestration',
          'Data ingestion, indexing, and retrieval for LLM applications',
          'Training custom language models',
          'Building conversational chatbots',
        ],
        correctIndex: 1,
        explanation: 'LlamaIndex is a data-first framework specifically designed to connect LLMs with external data through efficient ingestion, indexing, and retrieval pipelines.',
      },
      {
        id: 'li-intro-2',
        question: 'Which type of application is LlamaIndex best suited for?',
        options: [
          'Real-time chat applications',
          'Retrieval-Augmented Generation (RAG) systems',
          'Image generation pipelines',
          'Code compilation tools',
        ],
        correctIndex: 1,
        explanation: 'LlamaIndex excels at RAG applications where you need to retrieve relevant context from your data before generating LLM responses.',
      },
      {
        id: 'li-intro-3',
        question: 'What is a key advantage of LlamaIndex\'s data connector ecosystem?',
        options: [
          'It only works with JSON files',
          'It supports ingesting data from 100+ sources (APIs, PDFs, databases, etc.)',
          'It requires manual data formatting',
          'It only supports text files',
        ],
        correctIndex: 1,
        explanation: 'LlamaIndex provides a rich ecosystem of data connectors (via LlamaHub) that can ingest data from PDFs, databases, APIs, Slack, Notion, and many more sources.',
      },
    ],
  },
  {
    moduleId: 'llama-documents',
    questions: [
      {
        id: 'li-doc-1',
        question: 'What is the relationship between Documents and Nodes in LlamaIndex?',
        options: [
          'They are the same thing',
          'Documents are chunked into smaller Nodes for processing',
          'Nodes contain multiple Documents',
          'Documents replace Nodes after indexing',
        ],
        correctIndex: 1,
        explanation: 'Documents represent raw source data, which are then split into smaller Nodes (chunks) that can be individually indexed and retrieved.',
      },
      {
        id: 'li-doc-2',
        question: 'What does the SentenceSplitter do?',
        options: [
          'Translates sentences between languages',
          'Splits documents into sentence-level chunks (Nodes)',
          'Merges multiple documents together',
          'Validates sentence grammar',
        ],
        correctIndex: 1,
        explanation: 'SentenceSplitter is a node parser that chunks Documents into Nodes based on sentence boundaries, respecting a configurable chunk size.',
      },
      {
        id: 'li-doc-3',
        question: 'Why are Nodes important in the LlamaIndex pipeline?',
        options: [
          'They reduce storage costs',
          'They enable granular retrieval of relevant chunks rather than entire documents',
          'They encrypt the data for security',
          'They are required for all LLM calls',
        ],
        correctIndex: 1,
        explanation: 'Nodes allow the retriever to find and return the most relevant small chunks of text, rather than entire documents, making responses more focused and accurate.',
      },
    ],
  },
  {
    moduleId: 'llama-indexes',
    questions: [
      {
        id: 'li-idx-1',
        question: 'What is the most commonly used index type in LlamaIndex?',
        options: [
          'ListIndex',
          'TreeIndex',
          'VectorStoreIndex',
          'KeywordIndex',
        ],
        correctIndex: 2,
        explanation: 'VectorStoreIndex is the most popular index type. It converts nodes into vector embeddings and uses similarity search to find relevant content.',
      },
      {
        id: 'li-idx-2',
        question: 'What does the similarityTopK parameter control in a retriever?',
        options: [
          'The embedding dimension size',
          'How many of the most similar nodes to return',
          'The speed of retrieval',
          'The maximum document size',
        ],
        correctIndex: 1,
        explanation: 'similarityTopK controls how many top-matching nodes the retriever returns. Setting it to 3 means the 3 most similar nodes to your query will be returned.',
      },
      {
        id: 'li-idx-3',
        question: 'How does a VectorStoreIndex find relevant content?',
        options: [
          'Keyword matching like a search engine',
          'Random sampling of nodes',
          'Embedding similarity (cosine distance between vectors)',
          'Alphabetical ordering',
        ],
        correctIndex: 2,
        explanation: 'VectorStoreIndex converts text into numerical vectors (embeddings) and uses cosine similarity to find nodes whose meaning is closest to the query.',
      },
    ],
  },
  {
    moduleId: 'llama-queries',
    questions: [
      {
        id: 'li-qe-1',
        question: 'How does a Query Engine differ from a Retriever?',
        options: [
          'They are identical components',
          'A Query Engine adds LLM synthesis on top of retrieval results',
          'A Retriever is more advanced than a Query Engine',
          'Query Engines do not use indexes',
        ],
        correctIndex: 1,
        explanation: 'A Retriever only fetches relevant nodes. A Query Engine wraps a Retriever and adds an LLM response synthesis step to generate a natural language answer.',
      },
      {
        id: 'li-qe-2',
        question: 'What is "response synthesis" in LlamaIndex?',
        options: [
          'Creating fake responses for testing',
          'The process of combining retrieved nodes with an LLM to generate a coherent answer',
          'Compressing responses to save tokens',
          'Translating responses to other languages',
        ],
        correctIndex: 1,
        explanation: 'Response synthesis is the step where retrieved context nodes are formatted into a prompt and sent to an LLM to generate a coherent, contextual answer.',
      },
      {
        id: 'li-qe-3',
        question: 'Which method converts an index into a query engine?',
        options: [
          '.toQueryEngine()',
          '.createEngine()',
          '.asQueryEngine()',
          '.buildQuery()',
        ],
        correctIndex: 2,
        explanation: 'The .asQueryEngine() method on an index creates a QueryEngine that combines retrieval and LLM synthesis into a single queryable interface.',
      },
    ],
  },
  {
    moduleId: 'llama-agents',
    questions: [
      {
        id: 'li-ag-1',
        question: 'What type of agent does LlamaIndex primarily use?',
        options: [
          'Chain-of-Thought Agent',
          'ReAct Agent (Reasoning + Acting)',
          'Rule-Based Agent',
          'Genetic Algorithm Agent',
        ],
        correctIndex: 1,
        explanation: 'LlamaIndex uses ReAct (Reasoning + Acting) agents that think step-by-step, decide which tool to use, observe results, and iterate until they have an answer.',
      },
      {
        id: 'li-ag-2',
        question: 'What does FunctionTool allow you to create?',
        options: [
          'A new LLM model',
          'A custom tool from a regular function that agents can use',
          'A vector database',
          'A document parser',
        ],
        correctIndex: 1,
        explanation: 'FunctionTool wraps a regular function into a tool interface that agents can discover and call, with a name, description, and parameter schema.',
      },
      {
        id: 'li-ag-3',
        question: 'How can a LlamaIndex agent use a QueryEngine?',
        options: [
          'It cannot use query engines',
          'By wrapping the QueryEngine as a QueryEngineTool',
          'By replacing the agent with a query engine',
          'By converting the agent to a retriever',
        ],
        correctIndex: 1,
        explanation: 'Query engines can be wrapped as QueryEngineTools, allowing agents to use them alongside other tools for complex reasoning tasks that involve data retrieval.',
      },
    ],
  },
];
