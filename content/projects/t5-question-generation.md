---
title: Automatic question generation for science
year: 2025
role: Co-author · published paper, Jurnal SERINA
summary: A T5 model fine-tuned on SQuAD and SciQ that turns an English science paragraph into practice questions with answers, so teachers spend less time writing question banks by hand.
tags: [Python, NLP, T5, Hugging Face]
cover: /projects/t5-input.jpg
coverStyle: browser
featured: true
order: 4
links:
  paper: https://doi.org/10.24912/jsstk.v3i1.37097
---

*Pembangkit Pertanyaan Otomatis Berbasis Paragraf untuk Bidang Sains dengan Menggunakan Model T5*, by Hengky Laurencio, Louis Febriano, Samuel Supardjo, and Viny Christanti Mawardi. Published in *Jurnal Serina Sains, Teknik dan Kedokteran*, Vol. 3 No. 1 (2025), pages 55–64, and presented at SERINA IX, Universitas Tarumanagara, in June 2025.

## Problem

Writing good reading-comprehension questions by hand is slow and the quality varies from teacher to teacher, especially for online classes that need many paragraph-based questions.

## What we built

- **Data:** SQuAD v1.1 to learn how comprehension questions are phrased, and SciQ for science content, merged into one training set.
- **Model:** T5 (Text-to-Text Transfer Transformer) with its SentencePiece tokenizer, fine-tuned in two stages with Seq2SeqTrainer: 3 epochs, learning rate 3e-5, batch size 4.
- **App:** paste an English science paragraph, get a list of questions with answers you can show or hide.

![Generated questions for a paragraph about photosynthesis, each with a hidden answer](/projects/t5-output.jpg)

## Result

| Metric | Score |
|---|---|
| BLEU | 0.2003 |
| ROUGE-1 | 0.4624 |
| ROUGE-2 | 0.1755 |
| ROUGE-L | 0.3418 |

Best training loss was 0.4863 and best validation loss 0.4340. ROUGE-1 shows the questions capture almost half of the key words in the reference questions; the lower ROUGE-2 shows word pairs still need work.

## What we would do next

Better preprocessing and tuning to lower the loss, multiple-choice questions with distractors, and training on Indonesian data, since the model only works in English for now.
