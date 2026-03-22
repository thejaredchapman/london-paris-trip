import { BookOpen, Puzzle, Database, Cpu } from 'lucide-react';

import type { SectionData, ProjectData } from './langchainContent';

export const haystackModules: SectionData[] = [
  {
    id: 'hay-intro',
    title: 'Introduction to Haystack',
    icon: BookOpen,
    description: 'An open-source framework by deepset for building production-grade NLP and LLM applications.',
    content: [
      {
        subtitle: 'What is Haystack?',
        text: 'Haystack is an open-source framework developed by deepset for building production-grade NLP and LLM applications. It provides a pipeline-based architecture that makes it straightforward to combine different components — such as retrievers, generators, and preprocessors — into end-to-end systems. Whether you are building search engines, question-answering systems, or retrieval-augmented generation (RAG) pipelines, Haystack gives you the building blocks and the glue to assemble them reliably.',
      },
      {
        subtitle: 'Core Philosophy',
        text: '1. Modular Components: Every capability (generation, retrieval, conversion, ranking) is encapsulated in a self-contained component with clearly defined inputs and outputs.\n2. Composable Pipelines: Components are wired together into directed acyclic graph (DAG) pipelines, letting you build arbitrarily complex workflows from simple pieces.\n3. Production-Ready: Haystack is designed for real-world deployments with built-in support for logging, evaluation, and scalable document stores.\n4. Framework-Agnostic: Use any LLM provider (OpenAI, Hugging Face, Cohere, and more) or any document store backend without rewriting your pipeline logic.',
      },
    ],
  },
  {
    id: 'hay-components',
    title: 'Components & Pipelines',
    icon: Puzzle,
    description: 'Building blocks with defined inputs and outputs wired together into powerful pipelines.',
    content: [
      {
        subtitle: 'What are Components?',
        text: 'Components are the fundamental building blocks of Haystack. Each component is a Python class that declares typed inputs and outputs. Examples include Generators (produce text from LLMs), Retrievers (fetch relevant documents from a store), Converters (transform file formats into Haystack Documents), and Builders (construct prompts from templates). Because every component follows the same interface contract, they can be freely mixed and matched.',
      },
      {
        subtitle: 'Pipeline Architecture',
        text: 'A Haystack Pipeline is a directed acyclic graph (DAG) of components. You add components by name, then connect an output of one component to an input of another. The framework performs automatic type checking at connection time, ensuring that an output type matches the expected input type before you ever run the pipeline. This catches wiring mistakes early and makes pipelines self-documenting.',
        code: `from haystack import Pipeline
from haystack.components.generators import OpenAIGenerator
from haystack.components.builders import PromptBuilder

prompt_builder = PromptBuilder(template="Tell me a joke about {{topic}}")
llm = OpenAIGenerator(model="gpt-4")

pipe = Pipeline()
pipe.add_component("prompt_builder", prompt_builder)
pipe.add_component("llm", llm)
pipe.connect("prompt_builder", "llm")

result = pipe.run({"prompt_builder": {"topic": "programming"}})
print(result["llm"]["replies"][0])`,
        language: 'python',
      },
    ],
  },
  {
    id: 'hay-stores',
    title: 'Document Stores',
    icon: Database,
    description: 'Backends for storing and retrieving documents that power search and retrieval pipelines.',
    content: [
      {
        subtitle: 'What are Document Stores?',
        text: 'Document Stores are the storage backends where Haystack persists and retrieves documents. They provide a unified interface regardless of the underlying technology. Built-in options include InMemoryDocumentStore (great for prototyping and testing), Elasticsearch (full-text and vector search at scale), Pinecone (managed vector database), Weaviate, Chroma, and many more. Each store supports writing, reading, filtering, and deleting documents through the same API.',
      },
      {
        subtitle: 'Writing and Retrieving Documents',
        text: 'Documents in Haystack are represented by the Document class, which holds content (text, tables, or binary data) along with optional metadata and embeddings. You write documents into a store and later retrieve them via retrievers that are connected to that store. This separation of storage and retrieval logic keeps your pipelines clean and your data layer swappable.',
        code: `from haystack import Document
from haystack.document_stores.in_memory import InMemoryDocumentStore

document_store = InMemoryDocumentStore()

documents = [
    Document(content="Python is a versatile programming language."),
    Document(content="Haystack makes NLP pipeline development easy."),
    Document(content="RAG combines retrieval with generation."),
]

document_store.write_documents(documents)
print(f"Stored {document_store.count_documents()} documents")`,
        language: 'python',
      },
    ],
  },
  {
    id: 'hay-generators',
    title: 'Generators & Retrievers',
    icon: Cpu,
    description: 'Core components that produce text and fetch relevant documents for your pipelines.',
    content: [
      {
        subtitle: 'Generators',
        text: 'Generators are LLM wrapper components that take a prompt and produce text. Haystack ships with generators for multiple providers: OpenAIGenerator for OpenAI models, HuggingFaceLocalGenerator for locally-hosted Hugging Face models, AnthropicGenerator for Claude, and more. Each generator normalizes the provider-specific API into a consistent interface so that swapping one LLM for another requires changing only one line of code.',
      },
      {
        subtitle: 'Retrievers',
        text: 'Retrievers are components that fetch relevant documents from a Document Store given a query. Haystack provides several retriever types: BM25 retrievers for keyword-based search, embedding retrievers for semantic similarity search, and hybrid retrievers that combine both approaches. Each retriever is tied to a specific Document Store instance at initialization time.',
      },
      {
        subtitle: 'Building a RAG Pipeline',
        text: 'The real power of Haystack emerges when you combine Retrievers and Generators into a Retrieval-Augmented Generation (RAG) pipeline. The retriever fetches relevant context from your document store, a prompt builder injects that context into a template, and the generator produces a grounded answer. This pattern dramatically reduces hallucinations and lets your application answer questions over private or domain-specific data.',
        code: `from haystack import Pipeline, Document
from haystack.document_stores.in_memory import InMemoryDocumentStore
from haystack.components.retrievers.in_memory import InMemoryBM25Retriever
from haystack.components.generators import OpenAIGenerator
from haystack.components.builders import PromptBuilder

# Setup document store
store = InMemoryDocumentStore()
store.write_documents([
    Document(content="Haystack 2.0 uses a pipeline architecture."),
    Document(content="Components are connected via their inputs and outputs."),
])

# Build RAG pipeline
template = """Given these documents: {{documents}}
Answer: {{query}}"""

rag = Pipeline()
rag.add_component("retriever", InMemoryBM25Retriever(document_store=store))
rag.add_component("prompt", PromptBuilder(template=template))
rag.add_component("llm", OpenAIGenerator())
rag.connect("retriever", "prompt.documents")
rag.connect("prompt", "llm")

result = rag.run({"retriever": {"query": "How does Haystack work?"},
                   "prompt": {"query": "How does Haystack work?"}})`,
        language: 'python',
      },
    ],
  },
];

export const haystackProjects: ProjectData[] = [
  {
    id: 'hay-proj-1',
    title: 'Simple Q&A Pipeline',
    difficulty: 'Beginner',
    description: 'Build a basic question-answering pipeline using a PromptBuilder and a Generator. The pipeline accepts a user question, formats it into a prompt with hardcoded context, and returns a generated answer.',
    objectives: [
      'Create a PromptBuilder with a template that accepts a question variable.',
      'Connect the PromptBuilder to a Generator component.',
      'Run the pipeline end-to-end and print the generated answer.',
    ],
    agnosticDataHint: 'Use hardcoded context strings directly in your prompt template, e.g., "Given the following context: \'Python was created by Guido van Rossum...\' Answer the question: {{question}}".',
  },
  {
    id: 'hay-proj-2',
    title: 'Document Search Engine',
    difficulty: 'Intermediate',
    description: 'Build a document search system powered by BM25 retrieval. Load a set of mock documents into an InMemoryDocumentStore and query them through a retrieval pipeline.',
    objectives: [
      'Set up an InMemoryDocumentStore and populate it with documents.',
      'Implement an InMemoryBM25Retriever connected to the store.',
      'Build a search pipeline that returns the top relevant documents for a query.',
    ],
    agnosticDataHint: 'Store 5-10 mock documents about different topics (e.g., space exploration, cooking recipes, programming languages) so you can test diverse queries and observe ranking differences.',
  },
  {
    id: 'hay-proj-3',
    title: 'Full RAG Pipeline with Evaluation',
    difficulty: 'Advanced',
    description: 'Build a complete Retrieval-Augmented Generation system that retrieves context from a document store, generates answers, and evaluates the quality of those answers against known ground truth.',
    objectives: [
      'Combine a Retriever and Generator into a single RAG pipeline.',
      'Add evaluation components to measure answer correctness and faithfulness.',
      'Compare retrieval strategies (e.g., BM25 vs. embedding-based) on the same question set.',
    ],
    agnosticDataHint: 'Use mock documents and predefined question-answer pairs (e.g., questions = [{"query": "What is Haystack?", "expected": "An open-source NLP framework by deepset."}]) to systematically evaluate pipeline performance.',
  },
];
