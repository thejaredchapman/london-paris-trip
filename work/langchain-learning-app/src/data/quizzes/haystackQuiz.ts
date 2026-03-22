import type { ModuleQuiz } from '../quizData';

export const haystackQuizzes: ModuleQuiz[] = [
  {
    moduleId: 'hay-intro',
    questions: [
      {
        id: 'hay-intro-1',
        question: 'Who developed the Haystack framework?',
        options: ['OpenAI', 'deepset', 'Hugging Face', 'Google'],
        correctIndex: 1,
        explanation: 'Haystack is an open-source NLP/LLM framework developed by deepset, a company focused on enterprise NLP solutions.',
      },
      {
        id: 'hay-intro-2',
        question: 'What architectural pattern does Haystack use?',
        options: [
          'Microservices architecture',
          'DAG-based pipeline architecture',
          'Monolithic class hierarchy',
          'Event-driven pub/sub',
        ],
        correctIndex: 1,
        explanation: 'Haystack uses a Directed Acyclic Graph (DAG) pipeline architecture where components are connected by their inputs and outputs.',
      },
      {
        id: 'hay-intro-3',
        question: 'What is Haystack\'s primary strength compared to other frameworks?',
        options: [
          'Multi-agent orchestration',
          'Production-grade NLP pipelines for search and QA',
          'Image and video processing',
          'Real-time streaming',
        ],
        correctIndex: 1,
        explanation: 'Haystack focuses on production-ready NLP pipelines, particularly for enterprise search, question answering, and document processing at scale.',
      },
    ],
  },
  {
    moduleId: 'hay-components',
    questions: [
      {
        id: 'hay-comp-1',
        question: 'What are Components in Haystack?',
        options: [
          'UI elements for building dashboards',
          'Modular building blocks with defined inputs and outputs',
          'Database tables for storing data',
          'Configuration files for the pipeline',
        ],
        correctIndex: 1,
        explanation: 'Components are the building blocks of Haystack pipelines. Each has defined input/output types, making them composable and type-safe.',
      },
      {
        id: 'hay-comp-2',
        question: 'How do you connect two components in a Haystack Pipeline?',
        options: [
          'Using the .chain() method',
          'Using the pipe.connect() method',
          'By importing them in the same file',
          'Using a configuration YAML file only',
        ],
        correctIndex: 1,
        explanation: 'Components are connected using pipe.connect("component_a", "component_b"), which wires the output of one component to the input of another.',
      },
      {
        id: 'hay-comp-3',
        question: 'What is a PromptBuilder used for in Haystack?',
        options: [
          'Building database queries',
          'Creating prompt templates with variable placeholders',
          'Parsing JSON responses',
          'Managing API keys',
        ],
        correctIndex: 1,
        explanation: 'PromptBuilder creates prompt templates with Jinja2-style variables ({{variable}}) that get filled in at runtime with actual data.',
      },
    ],
  },
  {
    moduleId: 'hay-stores',
    questions: [
      {
        id: 'hay-store-1',
        question: 'What is the simplest Document Store for development and testing?',
        options: [
          'ElasticsearchDocumentStore',
          'PineconeDocumentStore',
          'InMemoryDocumentStore',
          'PostgreSQLDocumentStore',
        ],
        correctIndex: 2,
        explanation: 'InMemoryDocumentStore stores documents in RAM, making it perfect for development, testing, and small datasets without any external dependencies.',
      },
      {
        id: 'hay-store-2',
        question: 'What method writes documents to a Haystack Document Store?',
        options: [
          '.add_documents()',
          '.write_documents()',
          '.insert()',
          '.store()',
        ],
        correctIndex: 1,
        explanation: 'The .write_documents() method is the standard way to write a list of Document objects to any Haystack Document Store.',
      },
      {
        id: 'hay-store-3',
        question: 'What is the Document class used for in Haystack?',
        options: [
          'Creating PDF files',
          'Representing a unit of text content with optional metadata',
          'Defining pipeline configurations',
          'Managing user authentication',
        ],
        correctIndex: 1,
        explanation: 'The Document class represents a piece of content (text, table, etc.) along with optional metadata, and is the basic data unit in Haystack.',
      },
    ],
  },
  {
    moduleId: 'hay-generators',
    questions: [
      {
        id: 'hay-gen-1',
        question: 'What is the role of a Generator in Haystack?',
        options: [
          'To generate embeddings for documents',
          'To wrap LLMs and produce text responses',
          'To generate test data',
          'To create pipeline configurations',
        ],
        correctIndex: 1,
        explanation: 'Generators are LLM wrappers that take prompts and produce text responses. Examples include OpenAIGenerator and HuggingFaceGenerator.',
      },
      {
        id: 'hay-gen-2',
        question: 'What does a Retriever do in a Haystack pipeline?',
        options: [
          'Generates text from a prompt',
          'Fetches relevant documents from a Document Store based on a query',
          'Stores documents in a database',
          'Validates user input',
        ],
        correctIndex: 1,
        explanation: 'Retrievers query a Document Store to find and return the most relevant documents for a given query, using methods like BM25 or embedding similarity.',
      },
      {
        id: 'hay-gen-3',
        question: 'In a Haystack RAG pipeline, what is the correct component order?',
        options: [
          'Generator → Retriever → PromptBuilder',
          'Retriever → PromptBuilder → Generator',
          'PromptBuilder → Retriever → Generator',
          'Retriever → Generator → PromptBuilder',
        ],
        correctIndex: 1,
        explanation: 'In a RAG pipeline: the Retriever fetches relevant documents, the PromptBuilder formats them into a prompt with the query, and the Generator produces the final answer.',
      },
      {
        id: 'hay-gen-4',
        question: 'What retrieval method does InMemoryBM25Retriever use?',
        options: [
          'Semantic embedding similarity',
          'BM25 keyword-based ranking',
          'Random sampling',
          'Exact string matching',
        ],
        correctIndex: 1,
        explanation: 'BM25 is a keyword-based ranking algorithm that scores documents based on term frequency and inverse document frequency, without requiring embeddings.',
      },
    ],
  },
];
