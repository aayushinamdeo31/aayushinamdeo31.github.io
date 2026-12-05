# Cutting Annotation Cost by ~99% with Multi-Agent LLM Judges

Evaluating product substitution quality at e-commerce scale hits two bottlenecks fast: **model integration friction** and **human annotation throughput**. In the Substitution Model Aggregation Service at Amazon, we tackled both systematically.

## 1. Pluggable, Zero-Code Model Evaluation

I designed a **pluggable, zero-code, open-source model architecture** orchestrated with **Apache Airflow** for end-to-end substitution quality evaluation.

- Integrated and benchmarked **9 open-source models** (including **MiniLM L6/L12 [62.9% accuracy]** and **BGE rerankers**) against **10 internal upstream substitution models**.
- The winning model now powers multiple Amazon **Detail Page substitution widgets** and product re-rankings.
- Authored the team SOP, architecture and design docs, and own the customer-experience (CX) dashboard and weekly operations.

## 2. Validating an Independent LLM Judge on Amazon Bedrock

To score reranking quality reliably without human-in-the-loop delays on every run, I built an independent **LLM judge using Anthropic Claude on Amazon Bedrock batch inference**.

An LLM-vs-human alignment evaluation achieved **81.2% accuracy**, validating that the judge's reranking decisions were reliable and unbiased compared against human ground truth—outperforming lightweight baselines like MiniLM L6/L12 (`62.9%`).

## 3. Multi-Agent Data Annotation at Scale

Even with a strong judge, curating labeled pairs manually was painfully slow: **12 weeks for a four-person team** at roughly **$200,000 annually**.

I built a **multi-agent framework** where specialized **annotator agents** and **judge agents** collaborate to label product pairs:

- Annotated **15,000 pairs in 2 days** (down from 12 weeks).
- Cut annual annotation cost by **~99%** (**$900 vs $200,000 annually**).

> You can step through a simulated annotator-to-judge trace in the **Multi-Agent LLM Judge** tab under the Interactive Workbench.
