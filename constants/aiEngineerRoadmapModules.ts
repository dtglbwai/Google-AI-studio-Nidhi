
import React from 'react';
import { 
    BrainCircuitIcon, CodeIcon, StrategyPyramidIcon, RobotIcon, 
    DatabaseIcon, GlobeIcon, ServerIcon, SparklesIcon 
} from '../components/icons';
import type { LearningModule } from '../types';

export const AI_ENGINEER_ROADMAP_MODULES: LearningModule[] = [
  {
    id: 'ai-eng-1-fundamentals',
    title: '1. AI Fundamentals',
    description: 'Master the prerequisites: Mathematics, Statistics, and Advanced Python for AI.',
    icon: CodeIcon,
    content: `
# 1. AI Fundamentals

Before diving into models, an AI Engineer must have a rock-solid foundation.

## Mathematics for AI
- **Linear Algebra:** Scalars, Vectors, Matrices, and Tensors.
- **Calculus:** Derivatives, Integrals, and Gradient Descent.
- **Probability & Statistics:** Distributions, Bayes' Theorem, and Hypothesis Testing.

## Python for AI Engineers
- **Advanced Python:** Decorators, Generators, and Asynchronous programming.
- **Data Libraries:** NumPy for numerical computing, Pandas for data manipulation.
- **Visualization:** Matplotlib and Seaborn to understand your data.

---

## Why these matter?
Every neural network is essentially a series of matrix multiplications (Linear Algebra) optimized by finding the minimum of a function (Calculus).
`
  },
  {
    id: 'ai-eng-2-ml-mastery',
    title: '2. Machine Learning Mastery',
    description: 'Supervised vs Unsupervised learning, and the classic algorithms that power AI.',
    icon: StrategyPyramidIcon,
    content: `
# 2. Machine Learning Mastery

Understand how machines actually "learn" from data patterns.

## Supervised Learning
- **Regression:** Predicting continuous values (Linear, Polynomial).
- **Classification:** Predicting categories (Logistic Regression, SVMs, Decision Trees).
- **Ensemble Methods:** Random Forests, XGBoost, and Gradient Boosting.

## Unsupervised Learning
- **Clustering:** K-Means, Hierarchical clustering.
- **Dimensionality Reduction:** PCA (Principal Component Analysis) and t-SNE.

---

## Key Concept: The ML Pipeline
1. Data Collection
2. Data Preprocessing & Cleaning
3. Feature Engineering
4. Model Training
5. Evaluation & Hyperparameter Tuning
`
  },
  {
    id: 'ai-eng-3-deep-learning',
    title: '3. Deep Learning & Neural Nets',
    description: 'Neural networks, CNNs for vision, and RNNs for sequential data.',
    icon: BrainCircuitIcon,
    content: `
# 3. Deep Learning & Neural Networks

Deep Learning is the subset of ML based on artificial neural networks.

## Architectures
- **ANN (Artificial Neural Networks):** The basic building blocks.
- **CNN (Convolutional Neural Networks):** The gold standard for Computer Vision.
- **RNN (Recurrent Neural Networks):** Designed for sequence data (LSTMs, GRUs).

## Frameworks
- **PyTorch:** Favored by researchers for its flexibility.
- **TensorFlow / Keras:** Widely used in production environments.

---

## Important Concepts
- **Backpropagation:** How the network updates its weights.
- **Activation Functions:** ReLU, Sigmoid, Tanh.
- **Overfitting:** When a model learns noise rather than patterns (and how to prevent it with Dropout/Regularization).
`
  },
  {
    id: 'ai-eng-4-llms-transformers',
    title: '4. Transformers & LLMs',
    description: 'The breakthrough that changed everything: Attention mechanisms and Large Language Models.',
    icon: SparklesIcon,
    content: `
# 4. Transformers & Large Language Models (LLMs)

This is the "AI Engineer's" primary domain in the modern era.

## The Transformer Revolution
- **Attention Mechanism:** "Attention is All You Need" - the paper that started it all.
- **Encoders & Decoders:** BERT (Encoder-only), GPT (Decoder-only), T5 (Encoder-Decoder).

## LLM Foundations
- **Tokenization:** How text is turned into numbers (Byte-Pair Encoding).
- **Embeddings:** Vector representations of meaning in high-dimensional space.
- **Context Window:** The "memory" limit of the model during a conversation.

---

## Modern LLMs
- **Closed Weights:** GPT-4, Gemini 1.5/2.0 Pro, Claude 3.5.
- **Open Weights:** Llama 3, Mistral, Mixtral, Qwen.
`
  },
  {
    id: 'ai-eng-5-rag-vector-db',
    title: '5. RAG & Vector Databases',
    description: 'Retrieval Augmented Generation: Connecting LLMs to your private data.',
    icon: DatabaseIcon,
    content: `
# 5. RAG & Vector Databases

LLMs are smart but they don't know your private data. RAG solves this.

## Retrieval Augmented Generation (RAG)
1. **Ingest:** Take documents (PDFs, Docs).
2. **Chunk:** Break them into small pieces.
3. **Embed:** Turn pieces into vectors using an embedding model.
4. **Store:** Put vectors into a Vector Database.
5. **Retrieve:** When a user asks a question, find the most similar chunks.
6. **Augment:** Send the chunks + the user question to the LLM.

## Vector Databases
- **Pinecone:** Managed vector DB.
- **Milvus / Weaviate:** High-performance open-source options.
- **ChromaDB:** Great for local development and prototyping.

---

## Advanced RAG
- **Hybrid Search:** Combining vector search with keyword (BM25) search.
- **Re-ranking:** Using a second model to verify the retrieved results.
`
  },
  {
    id: 'ai-eng-6-app-dev',
    title: '6. AI Application Development',
    description: 'Orchestration frameworks like LangChain and LlamaIndex.',
    icon: RobotIcon,
    content: `
# 6. AI Application Development

How to build a real product around an LLM.

## Orchestration Frameworks
- **LangChain:** The industry standard for building LLM chains and agents.
- **LlamaIndex:** Specifically optimized for data retrieval and RAG.
- **Haystack:** Another powerful alternative for search-centric AI.

## Agentic Workflows
- **Autonomous Agents:** Models that can use tools (Search, Code, APIs) to solve goals.
- **Multi-Agent Systems:** CrewAI, AutoGen - letting agents talk to each other.

---

## The "AI Stack"
- **Frontend:** React / Next.js.
- **Backend:** Python (FastAPI / Flask) or Node.js.
- **AI Layer:** LangChain + Gemini/OpenAI API.
`
  },
  {
    id: 'ai-eng-7-deployment-mlops',
    title: '7. Deployment & MLOps',
    description: 'Taking your models to production: Docker, Cloud, and Monitoring.',
    icon: ServerIcon,
    content: `
# 7. Deployment & MLOps

Build it, deploy it, monitor it.

## Deployment Strategies
- **Cloud Providers:** AWS (Sagemaker), GCP (Vertex AI), Azure AI.
- **Containerization:** Docker for consistent environments.
- **Orchestration:** Kubernetes for scaling.

## MLOps
- **Model Monitoring:** Tracking performance drift and latency.
- **Evaluation Frameworks:** RAGAS, Arize Phoenix - measuring if your RAG is actually working.
- **LLM Observability:** LangSmith, Helicone - tracking every prompt and response.

---

## Ethics & Safety
- **Bias Mitigation:** Ensuring your model isn't prejudiced.
- **Guardrails:** NeMo Guardrails, Llama Guard - preventing harmful outputs.
`
  },
];
