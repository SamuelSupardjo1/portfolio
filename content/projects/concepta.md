---
title: Concepta
role: Solo · undergraduate thesis
summary: A study assistant that answers programming theory questions from nine course modules and cites the module and page for every answer. It runs on a local LLM, so there is no API cost.
tags: [Python, RAG, ChromaDB, BM25, Ollama, Streamlit]
cover: /projects/concepta.jpg
coverStyle: browser
featured: true
order: 2
links:
  repo: https://github.com/SamuelSupardjo1/Concepta
---

Thesis: *Intelligent Learning Assistant Berbasis Structure Chunking untuk Mendukung Pembelajaran Teori Pemrograman* (an intelligent learning assistant based on structure chunking, for learning programming theory), Universitas Tarumanagara.

## Problem

Students ask the same theory questions after every class. General chatbots give confident answers that do not match the curriculum, and they are paid or need internet. Standard RAG makes it worse in one specific way: fixed-size chunking cuts a concept in half, so the model retrieves the wrong half.

## What I built

- **Content detection:** a rule-based step sorts every block of the 9 modules (1,630 pages) into Theory, Structure, Code, Activity, Question, or Noise. Only Theory and Structure (68% of 5,876 blocks) go into the knowledge base.
- **Structure chunking:** chunks follow the course hierarchy (track, lesson, section), and each one carries its headings and page number. That took the index from 2,089 fixed chunks to 1,062.
- **Hybrid retrieval:** ChromaDB embeddings (multilingual-e5-small) and BM25 merged with Reciprocal Rank Fusion, then reranked. A bilingual query expansion step, with no external API, lets students ask in Indonesian about material written in English.
- **Answering:** Qwen2.5 1.5B via Ollama on a normal laptop. Every answer names the module and page it came from.
- **Guardrails:**
  - Requests for code, homework, or debugging are declined before retrieval runs.
  - Questions outside the material are declined when the top reranker score is below 0.795, a threshold calibrated with Youden's J.
  - An answer validator checks each answer against its context; if it fails, the user gets an extractive answer quoted from the module instead.

![An answer in Concepta: an explanation of a Python concept, a "Verified (5 chunks)" badge, and the module and pages it came from](/projects/concepta-answer.jpg)

![The Knowledge Base page listing the nine course modules, each with its page and chunk count](/projects/concepta-knowledge-base.jpg)

![The three answer status badges: verified, material not available, and guardrail triggered](/projects/concepta-status-badges.jpg)

## Result

Compared with a fixed-chunking baseline on 100 benchmark questions:

- **Retrieval:** Precision@2 rose from 28.0% to 34.5%, and Hit@3 from 52.0% to 57.0%.
- **Answer quality:** BERTScore F1 rose from 0.5789 to 0.5882. Concepta was better on 39 questions, equal on 36, and worse on 25, mostly where the small model over-explained.
- **User acceptance:** five programming educators rated it 94.77% (308 of 325, average 4.74 of 5). "Matches the course material and cites the module" scored highest, at 98.67%.

## What I would do next

103 module pages are images only, so they are not searchable yet. Next steps are OCR or a vision-language model for those pages, and conversation memory so follow-ups like "why?" make sense.
