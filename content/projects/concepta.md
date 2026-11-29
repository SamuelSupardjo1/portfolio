---
title: Concepta
role: Solo · undergraduate thesis
summary: A study assistant that answers programming theory questions from nine curriculum books and cites the module and page for every answer. It runs on a local LLM, so there is no API cost.
tags: [Python, RAG, ChromaDB, BM25, Ollama, Streamlit]
cover: ""
featured: true
order: 2
links:
  repo: https://github.com/SamuelSupardjo1/Concepta
---

## Problem

Students ask the same theory questions after every class. General chatbots give confident answers that do not match the curriculum, and they are paid or need internet.

## What I built

- **Ingestion:** extracts text from 9 curriculum PDFs (Web Development, Python, AI), detects content types, and chunks by document structure instead of fixed length.
- **Retrieval:** hybrid search (ChromaDB embeddings + BM25), query expansion, module routing, and a cross-encoder reranker.
- **Answering:** Qwen2.5 1.5B via Ollama on a normal laptop. Every answer names the module and page it came from.
- **Guardrails:** questions outside the books are declined, and full homework code is not handed out.

## Result

<!-- TODO: tambahkan hasil evaluasi, mis. akurasi structure chunking vs fixed chunking, dan screenshot di public/projects/concepta.png -->
Compared structure-based chunking against a fixed-chunking baseline as part of the thesis.
