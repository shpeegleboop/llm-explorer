// Course content adapted from HuggingFace LLM Course
// https://huggingface.co/learn/llm-course/
// Rewritten for someone with strong scientific intuition but no CS/ML background

const chapters = [
  {
    id: 1,
    title: "What Are LLMs?",
    subtitle: "From human language to machine understanding",
    color: "blue",
    icon: "brain",
    cards: [
      {
        id: "1-1",
        type: "concept",
        front: "What is Natural Language Processing (NLP)?",
        back: "NLP is the field of computer science focused on giving computers the ability to understand, interpret, and generate human language. Think of it like teaching a computer to \"read\" and \"write\" — not by memorizing rules of grammar, but by learning patterns from massive amounts of text.",
        detail: "Just like how you learned language as a child by hearing millions of sentences (not by studying grammar textbooks), NLP systems learn language by processing enormous datasets of text. The key insight: language has statistical patterns that machines can learn to exploit.",
        difficulty: "beginner"
      },
      {
        id: "1-2",
        type: "concept",
        front: "What is a Large Language Model (LLM)?",
        back: "An LLM is a type of AI that has been trained on enormous amounts of text data to understand and generate human language. \"Large\" refers to both the amount of training data (often trillions of words) and the number of parameters (adjustable values the model learns — think of them like synaptic weights in a neural network).",
        detail: "Biology analogy: If a protein's function is determined by its 3D structure (which is determined by its amino acid sequence), an LLM's behavior is determined by billions of numerical parameters learned from text data. The model doesn't \"know\" anything — it has learned incredibly sophisticated statistical patterns about how language works.",
        difficulty: "beginner"
      },
      {
        id: "1-3",
        type: "concept",
        front: "How does an LLM actually generate text?",
        back: "An LLM generates text one word (or token) at a time, by predicting what comes next. Given the text so far, it calculates a probability for every possible next word, then picks one. It's like the world's most sophisticated autocomplete.",
        detail: "Imagine you see: \"The cat sat on the ___\". You'd probably predict \"mat\" or \"chair\" or \"floor\". An LLM does the same thing, but with probabilities for tens of thousands of possible words, informed by patterns learned from reading essentially the entire internet. Each word it generates gets fed back in as context for the next prediction.",
        difficulty: "beginner"
      },
      {
        id: "1-4",
        type: "analogy",
        front: "Biology Analogy: LLMs are like...",
        back: "LLMs are like ribosomes reading mRNA. A ribosome reads a sequence of codons and produces a chain of amino acids, one at a time, where each choice depends on the current codon. An LLM reads a sequence of words and produces a chain of new words, one at a time, where each choice depends on ALL the words that came before it.",
        detail: "But unlike ribosomes (which follow a strict codon table), LLMs work probabilistically — there's no fixed lookup table. The \"rules\" for what comes next were learned by processing billions of text examples, making the system flexible enough to write poetry, answer questions, or even write code.",
        difficulty: "beginner"
      },
      {
        id: "1-5",
        type: "concept",
        front: "What is a \"parameter\" in a neural network?",
        back: "A parameter is a single adjustable number inside the model. During training, the model tweaks millions or billions of these numbers to get better at its task. Modern LLMs have billions of parameters — GPT-3 has 175 billion, Llama 3 has 405 billion.",
        detail: "Think of parameters like the adjustable settings on a microscope. Each one is just a number, but together they determine what the instrument can \"see.\" During training, these numbers are adjusted (a process called optimization) to minimize prediction errors. The more parameters a model has, the more nuanced patterns it can capture — but it also needs more data and computing power.",
        difficulty: "beginner"
      },
      {
        id: "1-6",
        type: "concept",
        front: "What is \"training\" an LLM?",
        back: "Training is the process of showing the model billions of text examples and having it learn to predict the next word. When it predicts wrong, its parameters are adjusted slightly to do better next time. This process repeats trillions of times across the entire dataset.",
        detail: "It's remarkably similar to evolution by natural selection — but sped up enormously. Each training step is like a \"generation\": the model makes predictions, gets feedback (was it right or wrong?), and adjusts. The \"fitness function\" is simply: how well can you predict the next word? After training on terabytes of text, the model develops emergent abilities like answering questions, writing code, and reasoning — none of which were explicitly programmed.",
        difficulty: "beginner"
      },
      {
        id: "1-7",
        type: "concept",
        front: "What is \"self-supervised learning\"?",
        back: "Self-supervised learning means the training data labels itself. Instead of humans manually labeling data (\"this sentence is positive\"), the model learns by trying to predict parts of text that have been hidden. The text IS the teacher.",
        detail: "This is what makes LLMs possible at scale. Imagine if every protein structure in the PDB required a scientist to manually label every interaction. Instead, self-supervised learning is like having the protein fold itself and the model learns by trying to predict the structure. For LLMs: take any text, hide the next word, and ask the model to predict it. The actual next word is the \"answer.\" Free labels from unlimited text data!",
        difficulty: "intermediate"
      },
      {
        id: "1-8",
        type: "quiz",
        question: "An LLM with 70 billion parameters was trained on 2 trillion words. What does it actually \"know\"?",
        options: [
          "It has memorized 2 trillion words of text",
          "It has learned statistical patterns about language compressed into 70 billion numbers",
          "It understands language the same way humans do",
          "It has a database of facts it can look up"
        ],
        correct: 1,
        explanation: "LLMs don't memorize or truly \"understand\" — they compress patterns from their training data into their parameters. Those 70 billion numbers encode relationships between words, concepts, and patterns that allow the model to generate plausible text. It's lossy compression of the training data into a statistical model."
      },
      {
        id: "1-9",
        type: "concept",
        front: "What are the limitations of LLMs?",
        back: "LLMs have several important limitations: (1) Hallucination — they confidently generate false information because they optimize for \"sounds plausible\" not \"is true.\" (2) No real understanding — they manipulate patterns, not concepts. (3) Bias — they reflect biases present in training data. (4) Context windows — they can only \"see\" a limited amount of text at once.",
        detail: "Hallucination is perhaps the most critical issue. An LLM will confidently cite a paper that doesn't exist because the pattern \"Author et al., 2023 showed that...\" is statistically common. It doesn't verify facts — it generates text that LOOKS like it should be true. This is why LLMs are powerful tools but poor oracles. Always verify critical information.",
        difficulty: "beginner"
      },
      {
        id: "1-10",
        type: "concept",
        front: "What is \"transfer learning\"?",
        back: "Transfer learning means training a model on a huge general dataset first (pretraining), then adapting it to a specific task with a smaller dataset (fine-tuning). It's like getting a broad education before specializing.",
        detail: "Biology parallel: Think of stem cells. A stem cell has general potential (pretrained on \"being a cell\"), and then it differentiates into a specific cell type based on local signals (fine-tuning). Similarly, an LLM pretrained on general text can be fine-tuned to do medical diagnosis, legal analysis, or code generation with relatively little specialized data. This is vastly more efficient than training from scratch for each task.",
        difficulty: "intermediate"
      }
    ]
  },
  {
    id: 2,
    title: "The Transformer Architecture",
    subtitle: "The engine that powers modern AI",
    color: "purple",
    icon: "cpu",
    cards: [
      {
        id: "2-1",
        type: "concept",
        front: "What is a Transformer?",
        back: "A Transformer is the neural network architecture that powers virtually all modern LLMs. Introduced in 2017 in the paper \"Attention Is All You Need,\" it replaced older approaches and enabled the AI revolution we're seeing today. GPT, BERT, Llama, and Claude all use Transformer architecture.",
        detail: "Before Transformers, the dominant approach was Recurrent Neural Networks (RNNs), which processed text sequentially — one word at a time, left to right. This was painfully slow and made it hard to capture long-range relationships. Transformers process all words simultaneously using a mechanism called \"attention,\" making them dramatically faster and more powerful.",
        difficulty: "beginner"
      },
      {
        id: "2-2",
        type: "concept",
        front: "What is the \"Attention\" mechanism?",
        back: "Attention is the key innovation of Transformers. It allows the model to look at ALL other words in the input when processing each word, and learn which words are most relevant to each other. It answers the question: \"When understanding this word, which other words should I pay attention to?\"",
        detail: "Consider the sentence: \"The animal didn't cross the street because it was too tired.\" What does \"it\" refer to? The animal, obviously — but how does a machine know? Attention lets the model assign high \"relevance scores\" between \"it\" and \"animal.\" Each word can attend to every other word, and the model learns these relevance patterns from data. This is computed as a mathematical operation on vectors (arrays of numbers) representing each word.",
        difficulty: "intermediate"
      },
      {
        id: "2-3",
        type: "analogy",
        front: "Biology Analogy: Attention is like...",
        back: "Attention is like allosteric regulation in proteins. Just as a regulatory molecule binding at one site can affect protein activity at a distant site, the attention mechanism lets distant words in a sentence influence how each word is \"interpreted\" by the model.",
        detail: "In a protein, allosteric effects allow information to propagate across the structure — a small molecule binding far from the active site can completely change its function. Similarly, attention allows information to flow between any two positions in a sentence, regardless of distance. The word \"not\" at the beginning of a long sentence can completely change the meaning of words at the end, and attention captures this.",
        difficulty: "intermediate"
      },
      {
        id: "2-4",
        type: "concept",
        front: "What are the three types of Transformer architectures?",
        back: "1. **Encoder-only** (e.g., BERT): Reads entire text at once, good for understanding/classifying text.\n2. **Decoder-only** (e.g., GPT, Llama, Claude): Generates text left-to-right, good for writing and conversation.\n3. **Encoder-decoder** (e.g., T5, BART): Reads input then generates output, good for translation and summarization.",
        detail: "Think of it like this:\n- **Encoder-only** = a reader/analyst. It takes in text and produces an understanding of it. Like reading a research paper and classifying what field it's in.\n- **Decoder-only** = a writer. It produces text one token at a time. This is what ChatGPT and Claude use.\n- **Encoder-decoder** = a translator. It reads the full input, then generates an output. Like reading English and writing French.",
        difficulty: "intermediate"
      },
      {
        id: "2-5",
        type: "concept",
        front: "What is an Encoder?",
        back: "An encoder processes the ENTIRE input text at once, with each word able to attend to every other word (bidirectional attention). It produces a rich numerical representation of the input — a \"compressed understanding\" that captures meaning, context, and relationships.",
        detail: "The encoder uses bidirectional attention: when processing the word \"bank\" in \"I went to the river bank,\" it can see both \"river\" (before) and the full context (after). This lets it figure out that \"bank\" means a riverbank, not a financial institution. The output is a set of vectors (one per word) that encode the meaning of each word in context. BERT is the most famous encoder-only model.",
        difficulty: "intermediate"
      },
      {
        id: "2-6",
        type: "concept",
        front: "What is a Decoder?",
        back: "A decoder generates text one token at a time, left to right. When predicting the next word, it can only look at words that came BEFORE it (not after) — this is called \"causal\" or \"autoregressive\" attention. This is how GPT, Llama, and Claude work.",
        detail: "The decoder uses masked attention: when generating the 5th word, it can only attend to words 1-4 (not words 6, 7, etc., because those don't exist yet). It's like writing a sentence where you can only read what you've written so far. This constraint makes generation possible — the model predicts word by word, always moving forward. Modern LLMs (ChatGPT, Claude, Llama) are all decoder-only models.",
        difficulty: "intermediate"
      },
      {
        id: "2-7",
        type: "concept",
        front: "What is a \"token\" in the context of LLMs?",
        back: "A token is the basic unit that an LLM reads and generates. It's not exactly a word — it's more like a word fragment. Common words are single tokens (\"the\", \"cat\"), while uncommon words get split into pieces (\"photosynthesis\" → \"photo\" + \"synth\" + \"esis\").",
        detail: "Why not just use whole words? Because there are too many possible words (including misspellings, technical terms, names, etc.). Instead, tokenizers break text into common subword pieces. A typical LLM vocabulary has 32,000-100,000 tokens. Fun fact: the word \"molecular\" might be split into \"mole\" + \"cular\" or kept as one token, depending on the tokenizer. On average, one token ≈ 0.75 words in English.",
        difficulty: "beginner"
      },
      {
        id: "2-8",
        type: "concept",
        front: "What are the three main tokenization strategies?",
        back: "1. **Byte-Pair Encoding (BPE)**: Starts with characters, repeatedly merges the most common pair. Used by GPT models.\n2. **WordPiece**: Similar to BPE but uses a different merging criterion. Used by BERT.\n3. **SentencePiece/Unigram**: Starts with a large vocabulary and prunes it down. Used by T5, Llama.",
        detail: "BPE is the most intuitive: start with individual characters (a, b, c...), then merge the most frequent pair (say 't' + 'h' → 'th'), repeat thousands of times. Eventually you get tokens like 'the', 'ing', 'tion', and common whole words. It's an elegant compression algorithm — common patterns become single tokens, while rare text is still representable as character sequences.",
        difficulty: "intermediate"
      },
      {
        id: "2-9",
        type: "quiz",
        question: "Why was the Transformer architecture such a breakthrough compared to previous approaches?",
        options: [
          "It was the first neural network that could process text",
          "It uses attention to process all words simultaneously, capturing long-range relationships efficiently",
          "It memorizes entire documents word for word",
          "It uses a dictionary to look up word meanings"
        ],
        correct: 1,
        explanation: "Before Transformers, RNNs processed words sequentially (one after another), which was slow and struggled with long-range dependencies. Transformers use attention to process all words in parallel, allowing each word to directly interact with every other word. This is both faster (parallelizable on GPUs) and more effective at capturing meaning."
      },
      {
        id: "2-10",
        type: "concept",
        front: "What is a \"hidden state\" or \"embedding\"?",
        back: "An embedding is a list of numbers (a vector) that represents a word or token in a way the model can work with. Each token gets converted to a vector of 768 to 4096+ numbers. Words with similar meanings end up with similar vectors.",
        detail: "Imagine mapping every word to a point in space. Words like \"king\" and \"queen\" would be near each other, as would \"cat\" and \"dog.\" The famous example: vector(\"king\") - vector(\"man\") + vector(\"woman\") ≈ vector(\"queen\"). These embeddings are learned during training and capture deep semantic relationships. The model works entirely in this numerical \"embedding space\" — it never actually \"sees\" words, only vectors of numbers.",
        difficulty: "intermediate"
      },
      {
        id: "2-11",
        type: "concept",
        front: "Key Transformer Timeline",
        back: "**2017**: \"Attention Is All You Need\" paper introduces Transformers\n**2018**: GPT (first decoder-only LLM) and BERT (first encoder-only) released\n**2019**: GPT-2 shows surprising text generation ability\n**2020**: GPT-3 (175B parameters) demonstrates few-shot learning\n**2022**: ChatGPT launches, bringing LLMs to the mainstream\n**2023-24**: Llama, Mistral, Gemma — open-source LLMs proliferate",
        detail: "The pace of progress is staggering. GPT (2018) had 117M parameters. GPT-3 (2020) had 175B — a 1,500x increase in just 2 years. Each generation brought qualitative leaps in capability. The key realization: scaling up Transformers (more data, more parameters, more compute) consistently leads to better performance. This \"scaling law\" has driven the AI arms race.",
        difficulty: "beginner"
      }
    ]
  },
  {
    id: 3,
    title: "How Transformers Solve Tasks",
    subtitle: "From raw text to real-world applications",
    color: "emerald",
    icon: "zap",
    cards: [
      {
        id: "3-1",
        type: "concept",
        front: "What is a \"pipeline\" in the Hugging Face ecosystem?",
        back: "A pipeline is a high-level tool that bundles together all the steps needed to perform an NLP task: tokenizing the input text, running it through a model, and converting the model output into a human-readable result. It makes using AI models as simple as a single function call.",
        detail: "Under the hood, a pipeline does three things: (1) Preprocessing — tokenize the text into numbers. (2) Model inference — feed the numbers through the neural network. (3) Postprocessing — convert the model's raw output (logits) into something useful (labels, generated text, etc.). Without pipelines, you'd need to handle each step manually.",
        difficulty: "beginner"
      },
      {
        id: "3-2",
        type: "concept",
        front: "What is Text Classification?",
        back: "Text classification assigns a label to a piece of text. Examples: sentiment analysis (positive/negative), spam detection, topic categorization. The model reads the entire text and outputs a probability for each possible label.",
        detail: "Under the hood, an encoder model like BERT reads the full text, produces embeddings, then a \"classification head\" (a small neural network on top) converts the embedding into probabilities for each class. For sentiment analysis: input → \"This movie was fantastic!\" → model → {positive: 0.98, negative: 0.02}. This is one of the most common NLP applications in industry.",
        difficulty: "beginner"
      },
      {
        id: "3-3",
        type: "concept",
        front: "What is Named Entity Recognition (NER)?",
        back: "NER identifies and classifies named entities in text — like finding and labeling people (PER), organizations (ORG), and locations (LOC). For example: \"Marie Curie worked at the University of Paris\" → Marie Curie = PER, University of Paris = ORG.",
        detail: "NER is a \"token classification\" task — each word/token gets its own label. The model looks at each token in context and decides: is this part of a person's name? An organization? A location? Or nothing special? This is used in healthcare (extracting drug names, diseases), finance (extracting company names), and many other domains.",
        difficulty: "beginner"
      },
      {
        id: "3-4",
        type: "concept",
        front: "What is Text Generation?",
        back: "Text generation uses a decoder model to produce new text, one token at a time. Given a prompt, the model predicts the most likely next token, appends it to the input, and repeats. This is what ChatGPT and Claude do when they respond to you.",
        detail: "The model doesn't just pick the single most likely next word — that would produce boring, repetitive text. Instead, it samples from the probability distribution, sometimes choosing less likely but more interesting words. Parameters like \"temperature\" control this: low temperature = more predictable, high temperature = more creative/random. This is why you get slightly different responses each time.",
        difficulty: "beginner"
      },
      {
        id: "3-5",
        type: "concept",
        front: "What is Zero-Shot Classification?",
        back: "Zero-shot classification means the model can categorize text into classes it has NEVER been specifically trained on. You just describe the categories in plain language, and the model figures it out. No special training needed.",
        detail: "This is one of the most impressive LLM capabilities. Traditional ML: train a model on thousands of labeled examples for each specific task. Zero-shot: just tell the model \"classify this text as politics, sports, or science\" — and it works! The model leverages its general language understanding to perform new tasks on the fly. It's like how a well-educated person can evaluate claims about unfamiliar topics using general reasoning skills.",
        difficulty: "intermediate"
      },
      {
        id: "3-6",
        type: "concept",
        front: "What is Question Answering?",
        back: "Question answering (QA) comes in two flavors: **Extractive QA** — the model finds and highlights the answer within a given text passage. **Generative QA** — the model writes a new answer based on its knowledge. Extractive QA is like using a highlighter; generative QA is like writing an essay answer.",
        detail: "Extractive QA: Given a paragraph about photosynthesis and the question \"What gas do plants absorb?\", the model would highlight \"carbon dioxide\" in the text. It identifies the start and end positions of the answer span.\n\nGenerative QA: The model writes a fresh answer. This is what ChatGPT does — it doesn't extract from a document, it generates an answer from its training.",
        difficulty: "beginner"
      },
      {
        id: "3-7",
        type: "concept",
        front: "What are Summarization and Translation?",
        back: "**Summarization** condenses long text into a shorter version while preserving key information. **Translation** converts text from one language to another. Both are \"sequence-to-sequence\" tasks — they take text in and produce different text out.",
        detail: "These tasks are natural fits for encoder-decoder models (like T5 or BART). The encoder reads and \"understands\" the full input, then the decoder generates the output text. For summarization, the model must identify what's important (compression). For translation, it must preserve meaning across languages (transformation). Both require deep language understanding beyond simple pattern matching.",
        difficulty: "beginner"
      },
      {
        id: "3-8",
        type: "concept",
        front: "What is Masked Language Modeling?",
        back: "Masked Language Modeling (MLM) is a training technique where random words in a sentence are hidden (masked), and the model must predict them. \"The [MASK] sat on the mat\" → predict \"cat\". This is how BERT-style encoder models are trained.",
        detail: "MLM is like a fill-in-the-blank exercise at massive scale. By training on billions of masked sentences, the model learns deep understanding of language — grammar, semantics, common sense, and world knowledge all emerge from this simple task. The key difference from text generation: in MLM, the model can see words BOTH before and after the mask (bidirectional), giving it richer context. This is why BERT is better at understanding text, while GPT is better at generating it.",
        difficulty: "intermediate"
      },
      {
        id: "3-9",
        type: "concept",
        front: "What is Causal Language Modeling?",
        back: "Causal Language Modeling (CLM) is the training task for decoder models like GPT: predict the next word given all previous words. It's \"causal\" because each word can only depend on (be \"caused by\") the words before it — never words after it.",
        detail: "CLM is simpler than MLM but remarkably powerful at scale. The training objective is: given tokens 1, 2, 3, ..., n, predict token n+1. Repeat for every position in every document in the training set. This is the sole training objective for models like GPT-3 and Llama — and yet, from this simple next-word prediction, capabilities like reasoning, coding, and creative writing emerge. The \"unreasonable effectiveness of next-word prediction\" is one of the most surprising discoveries in AI.",
        difficulty: "intermediate"
      },
      {
        id: "3-10",
        type: "quiz",
        question: "You want to automatically extract all the gene names mentioned in a collection of research papers. Which NLP task is this?",
        options: [
          "Text generation",
          "Sentiment analysis",
          "Named Entity Recognition (NER)",
          "Summarization"
        ],
        correct: 2,
        explanation: "This is Named Entity Recognition (NER) — specifically, biomedical NER. You're identifying and extracting specific entities (gene names) from text, classifying each token as either a gene name or not. There are specialized bio-NER models fine-tuned on biomedical literature for exactly this purpose!"
      },
      {
        id: "3-11",
        type: "concept",
        front: "Beyond Text: Vision and Audio Transformers",
        back: "Transformers aren't just for text! **Vision Transformers (ViT)** split images into patches and process them like tokens. **Whisper** uses an encoder-decoder Transformer for speech recognition. The attention mechanism works on any sequential data.",
        detail: "ViT (Vision Transformer): Take an image, split it into a grid of patches (e.g., 16x16 pixel squares), flatten each patch into a vector, and process them with a Transformer — just like word tokens. Remarkably, this simple approach rivals specialized image architectures.\n\nWhisper: Converts audio into a spectrogram (visual representation of sound frequencies over time), processes it with a Transformer encoder, then generates text with a decoder. Trained on 680,000 hours of audio from the web.",
        difficulty: "intermediate"
      }
    ]
  },
  {
    id: 4,
    title: "Tokenization Deep Dive",
    subtitle: "How machines read text",
    color: "amber",
    icon: "type",
    cards: [
      {
        id: "4-1",
        type: "concept",
        front: "Why can't we just feed raw text to a model?",
        back: "Neural networks only understand numbers, not text. Tokenization is the process of converting text into a sequence of numbers (token IDs) that the model can process. It's the crucial bridge between human language and machine computation.",
        detail: "It's like how DNA sequencing converts physical molecules into digital data. The biological sequence ATCGATCG gets converted to a digital representation that computers can analyze. Similarly, \"Hello world\" might become [15496, 995] — two numbers that the model understands. The model never sees the actual text; it only works with these numerical IDs.",
        difficulty: "beginner"
      },
      {
        id: "4-2",
        type: "concept",
        front: "Why use subword tokenization instead of whole words?",
        back: "Whole-word tokenization has a problem: you'd need a separate entry for every possible word, including rare words, technical terms, and typos. That vocabulary would be enormous. Subword tokenization breaks words into common pieces, keeping the vocabulary manageable (typically 32K-100K tokens) while still representing any possible text.",
        detail: "Consider the word \"deoxyribonucleic.\" A whole-word tokenizer either has this word in its vocabulary (wasting space for a rare word) or marks it as [UNK] (unknown), losing all information. A subword tokenizer might split it into \"deoxy\" + \"ribo\" + \"nucle\" + \"ic\" — pieces that appear in other words too. The model can then understand new words by combining known pieces, much like how you can understand \"un-know-able\" from its parts.",
        difficulty: "intermediate"
      },
      {
        id: "4-3",
        type: "concept",
        front: "What is Byte-Pair Encoding (BPE)?",
        back: "BPE builds a vocabulary by starting with individual characters and repeatedly merging the most frequent adjacent pair. It's a greedy compression algorithm: \"t\"+\"h\"→\"th\", then \"th\"+\"e\"→\"the\", and so on, until the vocabulary reaches a target size.",
        detail: "Step by step:\n1. Start: vocabulary = {a, b, c, d, ..., z, space}\n2. Count all adjacent pairs in the training text\n3. Most frequent pair: \"t\" + \"h\" → add \"th\" to vocabulary\n4. Most frequent pair now: \"th\" + \"e\" → add \"the\" to vocabulary\n5. Repeat 32,000 times\n\nResult: common words like \"the\" are single tokens, common subwords like \"ing\" and \"tion\" are tokens, and rare words get split into known pieces. GPT-2, GPT-3, GPT-4, and Llama all use BPE.",
        difficulty: "intermediate"
      },
      {
        id: "4-4",
        type: "concept",
        front: "What are special tokens?",
        back: "Special tokens are reserved tokens with specific meanings that help the model understand the structure of its input:\n- **[CLS]**: \"Classification\" token, placed at the start (BERT)\n- **[SEP]**: Separator between segments\n- **[MASK]**: Placeholder for masked language modeling\n- **[PAD]**: Padding to make sequences equal length\n- **<|endoftext|>**: Marks end of a document (GPT)",
        detail: "These tokens are like punctuation marks for the model — they provide structural information. [CLS] is particularly clever: BERT places it at the start of every input, and after processing, the [CLS] token's embedding serves as a summary of the entire sequence. It's like having a designated \"summary slot\" that absorbs information from all other tokens through attention.",
        difficulty: "intermediate"
      },
      {
        id: "4-5",
        type: "concept",
        front: "What is an Attention Mask?",
        back: "An attention mask tells the model which tokens are real content (1) and which are just padding (0). Since we often process multiple texts in a batch, shorter texts get padded with dummy tokens to match the longest text. The mask ensures the model ignores padding tokens.",
        detail: "Example: Processing two sentences in a batch:\n- \"I love cats\" → tokens: [I, love, cats, PAD, PAD]\n- \"The cat sat on mat\" → tokens: [The, cat, sat, on, mat]\n\nAttention masks:\n- [1, 1, 1, 0, 0] — attend to first 3, ignore padding\n- [1, 1, 1, 1, 1] — attend to all\n\nWithout masks, the model would treat PAD tokens as real words and produce garbage results. The mask is a simple but essential piece of the puzzle.",
        difficulty: "intermediate"
      },
      {
        id: "4-6",
        type: "concept",
        front: "What is a \"context window\"?",
        back: "The context window is the maximum number of tokens a model can process at once. It's like the model's working memory. Early models had 512 tokens (~400 words). Modern models support 8K, 32K, 128K, or even 1M+ tokens.",
        detail: "This is a hard limit: if your input exceeds the context window, the model literally cannot see the extra tokens. For a 4K-token context window, a 10-page document might not fit in one go. Techniques to handle longer documents include: truncation (cut it off), chunking (split into pieces), or using architectures designed for long sequences (Longformer, which uses efficient attention patterns). The trend is toward larger context windows — Claude can handle 200K+ tokens.",
        difficulty: "beginner"
      },
      {
        id: "4-7",
        type: "quiz",
        question: "The word \"unbelievable\" would most likely be tokenized as:",
        options: [
          "One single token: \"unbelievable\"",
          "Split into subwords like: \"un\" + \"believ\" + \"able\"",
          "Split into individual characters: \"u\"+\"n\"+\"b\"+\"e\"...",
          "Marked as [UNK] (unknown)"
        ],
        correct: 1,
        explanation: "Subword tokenization (BPE, WordPiece) would split \"unbelievable\" into common morphological pieces like \"un\" + \"believ\" + \"able\". These subwords appear in many other words (\"undo\", \"believe\", \"capable\"), so the model can understand the word's meaning from its parts. Only very common words remain as single tokens."
      },
      {
        id: "4-8",
        type: "analogy",
        front: "Biology Analogy: Tokenization is like...",
        back: "Tokenization is like reading frames in genetics. Just as the same DNA sequence can be read differently depending on where you start (and how you chunk it into codons), the same text can be split into tokens differently depending on the tokenizer. The \"reading frame\" matters enormously for interpretation.",
        detail: "In genetics, AUGCAUGCAUG could be read as AUG-CAU-GCA-UG or A-UGC-AUG-CAU-G depending on the reading frame, giving completely different amino acid sequences. Similarly, different tokenizers split the same text differently — GPT's tokenizer and BERT's tokenizer produce different token sequences for identical text. Using the wrong tokenizer for a model is like reading DNA in the wrong frame: the results are meaningless.",
        difficulty: "intermediate"
      }
    ]
  },
  {
    id: 5,
    title: "Fine-Tuning & Transfer Learning",
    subtitle: "Teaching old models new tricks",
    color: "rose",
    icon: "settings",
    cards: [
      {
        id: "5-1",
        type: "concept",
        front: "What is fine-tuning?",
        back: "Fine-tuning takes a pretrained model (one that already understands language in general) and further trains it on a smaller, task-specific dataset. Instead of learning language from scratch, you're teaching an already-educated model to specialize in your domain.",
        detail: "The analogy is powerful: medical school. A medical student (pretrained model) already knows how to read, write, and reason (general language understanding). Fine-tuning is like their clinical rotations — they specialize with relatively little domain-specific training because they already have a strong foundation. Without pretraining, you'd need vastly more data and compute for each task.",
        difficulty: "beginner"
      },
      {
        id: "5-2",
        type: "concept",
        front: "What is a \"model head\"?",
        back: "A model head is a small neural network layer added on top of a pretrained model to adapt it for a specific task. The base model provides understanding; the head provides task-specific output. Different heads for different tasks: classification head, generation head, token classification head, etc.",
        detail: "Think of the base model as a Swiss Army knife handle — it provides the core functionality (language understanding). Model heads are the different blades: attach a classification head to do sentiment analysis, a NER head to extract entities, a QA head to answer questions. In code, this looks like: AutoModelForSequenceClassification (classification head), AutoModelForTokenClassification (NER head), AutoModelForCausalLM (generation head).",
        difficulty: "intermediate"
      },
      {
        id: "5-3",
        type: "concept",
        front: "What is the Hugging Face Hub?",
        back: "The Hugging Face Hub is like GitHub for AI models. It's a platform where researchers and developers share pretrained models, datasets, and demos. There are over 500,000 models available, from general-purpose LLMs to specialized models for medical text, code, or other domains.",
        detail: "Key features: (1) Model cards — documentation about each model's training, capabilities, and limitations. (2) Easy loading — one line of code: model = AutoModel.from_pretrained('model-name'). (3) Version control — models are tracked with Git. (4) Inference API — try models in your browser. (5) Spaces — host interactive demos. It's the central hub of the open-source AI ecosystem.",
        difficulty: "beginner"
      },
      {
        id: "5-4",
        type: "concept",
        front: "What is the Trainer API?",
        back: "The Trainer API is Hugging Face's high-level interface for fine-tuning models. Instead of writing training loops from scratch (managing gradients, learning rates, checkpoints, etc.), you configure a TrainingArguments object and let Trainer handle the complexity.",
        detail: "Without Trainer, fine-tuning requires: writing a training loop, managing the optimizer, handling gradient accumulation, implementing learning rate scheduling, saving checkpoints, logging metrics, handling distributed training across GPUs... Trainer wraps all of this into a clean interface. You provide: model, training arguments, dataset, tokenizer, and evaluation metrics. Trainer does the rest.",
        difficulty: "intermediate"
      },
      {
        id: "5-5",
        type: "concept",
        front: "What is a \"base model\" vs an \"instruct model\"?",
        back: "A **base model** is a raw LLM trained only on next-word prediction — it's good at continuing text but doesn't follow instructions well. An **instruct model** (or chat model) has been further trained to follow instructions, answer questions, and have conversations. It's the same base model, made helpful.",
        detail: "Base GPT-3 given the prompt \"What is DNA?\" might continue with \"What is RNA? What is protein?\" (because that pattern appears in textbooks). Instruct GPT-3 would actually answer the question. The \"instruction tuning\" process involves training on examples of instructions paired with good responses. This is also where safety training happens — teaching the model to refuse harmful requests.",
        difficulty: "intermediate"
      },
      {
        id: "5-6",
        type: "concept",
        front: "What is Supervised Fine-Tuning (SFT)?",
        back: "SFT takes a base model and trains it on curated examples of (instruction, response) pairs. It's called \"supervised\" because each example has a clear correct answer. This is how base models become helpful assistants that can follow instructions.",
        detail: "The process:\n1. Collect thousands of high-quality (prompt, response) examples\n2. Format them as conversations using a chat template\n3. Train the model to predict the response given the prompt\n4. The model learns the pattern: when a human asks X, respond like Y\n\nThis is the most important step in turning a base language model into a useful tool. The quality of the training data matters enormously — a small set of excellent examples beats a large set of mediocre ones.",
        difficulty: "intermediate"
      },
      {
        id: "5-7",
        type: "concept",
        front: "What is LoRA (Low-Rank Adaptation)?",
        back: "LoRA is a technique for fine-tuning LLMs cheaply. Instead of updating ALL billions of parameters (expensive!), LoRA freezes the original model and adds small trainable \"adapter\" matrices. This reduces memory needs by 10-100x while achieving nearly the same quality.",
        detail: "Biology analogy: LoRA is like epigenetic modification. Instead of rewriting the entire genome (all model parameters), you add small chemical modifications (adapter matrices) that change gene expression (model behavior) without altering the underlying DNA (base parameters). The modifications are small but can dramatically change the organism's (model's) behavior.\n\nTechnically: LoRA adds two small matrices (A and B) to each layer. Instead of updating a 4096×4096 weight matrix (16M parameters), you learn a 4096×16 and a 16×4096 matrix (131K parameters total). Same effect, 100x fewer parameters to train.",
        difficulty: "advanced"
      },
      {
        id: "5-8",
        type: "concept",
        front: "What is QLoRA?",
        back: "QLoRA (Quantized LoRA) combines LoRA with quantization — storing the frozen base model in a compressed format (4-bit numbers instead of 16-bit). This lets you fine-tune a 65-billion parameter model on a single GPU that normally couldn't even fit the model in memory.",
        detail: "Quantization is like reducing image quality from RAW to JPEG — you lose some precision but save enormous space. A 65B model normally needs ~130GB of GPU memory (in 16-bit). Quantized to 4-bit, it needs only ~33GB, fitting on a single high-end GPU. Combined with LoRA (which means you only train a tiny fraction of parameters), fine-tuning large models becomes accessible to researchers without massive compute budgets.",
        difficulty: "advanced"
      },
      {
        id: "5-9",
        type: "quiz",
        question: "Why is fine-tuning so much more efficient than training from scratch?",
        options: [
          "Fine-tuning uses a smaller model",
          "The pretrained model already understands language, so it just needs task-specific adjustment",
          "Fine-tuning doesn't use GPUs",
          "Fine-tuning skips the tokenization step"
        ],
        correct: 1,
        explanation: "A pretrained model has already learned grammar, facts, reasoning patterns, and general language understanding from billions of examples. Fine-tuning leverages this foundation, needing only thousands (not billions) of task-specific examples. It's like how a biology PhD only needs a few months of bioinformatics training — not a whole new degree — because they already have the scientific foundation."
      },
      {
        id: "5-10",
        type: "concept",
        front: "What is a Chat Template?",
        back: "A chat template defines how conversations are formatted for the model. It specifies how to mark the boundaries between system instructions, user messages, and assistant responses. Different models use different templates (ChatML, Llama format, etc.).",
        detail: "Example of ChatML format:\n<|system|>You are a helpful assistant.<|end|>\n<|user|>What is DNA?<|end|>\n<|assistant|>DNA is...<|end|>\n\nThis structured format tells the model who is speaking and when each message ends. Using the wrong template for a model is like speaking the wrong language — the model gets confused because the structural markers don't match what it learned during training. Hugging Face provides apply_chat_template() to handle this automatically.",
        difficulty: "intermediate"
      }
    ]
  },
  {
    id: 6,
    title: "Reinforcement Learning & Alignment",
    subtitle: "Making AI helpful, honest, and harmless",
    color: "cyan",
    icon: "shield",
    cards: [
      {
        id: "6-1",
        type: "concept",
        front: "What is RLHF (Reinforcement Learning from Human Feedback)?",
        back: "RLHF is the technique that made ChatGPT possible. After pretraining and fine-tuning, the model is further trained using human preferences: humans rate model outputs, those ratings train a \"reward model,\" and the reward model guides the LLM to produce responses humans prefer.",
        detail: "The three-step process:\n1. **Collect human feedback**: Show humans two model responses to the same prompt, ask which is better\n2. **Train a reward model**: A separate model that predicts how much a human would like a given response (a numerical score)\n3. **Optimize the LLM**: Use the reward model to guide the LLM toward generating responses that score highly\n\nThis is how models learn to be helpful rather than just completing text. It's the difference between a model that continues \"How do I make a cake?\" with another question, versus one that actually provides a recipe.",
        difficulty: "intermediate"
      },
      {
        id: "6-2",
        type: "concept",
        front: "What is Reinforcement Learning (RL) in simple terms?",
        back: "RL is a learning paradigm where an agent learns by trial and error. It takes actions, receives rewards or penalties, and adjusts its behavior to maximize rewards over time. It's like training a dog: good behavior gets treats, bad behavior doesn't.",
        detail: "The core loop:\n1. **Observe** the current situation (state)\n2. **Take an action** based on your current strategy (policy)\n3. **Receive feedback** — a reward signal (positive or negative)\n4. **Update your strategy** to get more rewards next time\n5. Repeat\n\nFor LLMs: the \"action\" is generating a response. The \"reward\" comes from the reward model (or human feedback). The \"policy\" is the LLM's parameters. Over many iterations, the model learns to generate responses that earn high rewards.",
        difficulty: "beginner"
      },
      {
        id: "6-3",
        type: "concept",
        front: "What is PPO (Proximal Policy Optimization)?",
        back: "PPO is the RL algorithm used to train ChatGPT and many other LLMs. It updates the model's behavior gradually, preventing drastic changes that could break what the model already knows. It's the \"careful trainer\" — pushing improvement while maintaining stability.",
        detail: "The key insight of PPO: don't change the model too much in a single step, or it might \"forget\" what it already knows. PPO uses a mathematical \"clipping\" mechanism that limits how much the model's behavior can change per training step. Think of it like adjusting a microscope focus — tiny turns for precision, never spinning the knob wildly. This stability is critical when fine-tuning a model that already works well.",
        difficulty: "advanced"
      },
      {
        id: "6-4",
        type: "concept",
        front: "What is DPO (Direct Preference Optimization)?",
        back: "DPO is a simpler alternative to PPO+RLHF. Instead of training a separate reward model and then doing RL, DPO directly trains the LLM from pairs of (better response, worse response). It skips the middleman — no reward model needed.",
        detail: "DPO reformulated the RLHF math and proved you can achieve the same result by directly optimizing on preference pairs. Given a prompt and two responses (one preferred by humans, one not), DPO adjusts the model to increase the probability of the preferred response and decrease the probability of the dispreferred one. It's simpler, more stable, and cheaper than the full RLHF pipeline. This was a breakthrough in making alignment training more accessible.",
        difficulty: "advanced"
      },
      {
        id: "6-5",
        type: "concept",
        front: "What is GRPO (Group Relative Policy Optimization)?",
        back: "GRPO is a newer RL algorithm (used by DeepSeek R1) that generates a GROUP of responses to each prompt, scores them, and uses the best ones in the group as the training signal. No separate reward model needed — the group comparisons provide the signal.",
        detail: "How GRPO works:\n1. For each prompt, generate 4-16 different responses\n2. Score each response (using rule-based rewards, like \"did it get the math right?\")\n3. Within the group, calculate which responses are better/worse than average\n4. Update the model to make better-than-average responses more likely, and worse-than-average less likely\n\nThis is brilliant for tasks with verifiable answers (math, coding). You don't need humans to judge — you can automatically check if the answer is correct. DeepSeek used this to train models with strong reasoning abilities.",
        difficulty: "advanced"
      },
      {
        id: "6-6",
        type: "concept",
        front: "What was DeepSeek R1's \"Aha Moment\"?",
        back: "When training DeepSeek R1 with pure RL (no human demonstrations), the model spontaneously developed self-correction behavior. It would generate a solution, realize it was wrong, say \"Wait, let me reconsider...,\" and fix its reasoning. This emerged naturally from the reward signal — nobody programmed it to do this.",
        detail: "This is one of the most fascinating findings in recent AI research. With ONLY a reward signal (\"did you get the math problem right?\"), the model learned to:\n- Break problems into steps\n- Check its own work\n- Backtrack when it detected errors\n- Allocate more \"thinking\" to harder problems\n\nThis is called an \"emergent behavior\" — a complex capability that arises from simple training rules, much like how complex ant colony behavior emerges from simple individual ant rules. It suggests that reasoning might be a natural consequence of optimizing for correctness.",
        difficulty: "advanced"
      },
      {
        id: "6-7",
        type: "concept",
        front: "What is the DeepSeek R1 training pipeline?",
        back: "DeepSeek R1 uses a four-phase training approach:\n1. **Cold Start**: Fine-tune on a small high-quality dataset to establish basic response format\n2. **Reasoning RL**: Use GRPO on math/code tasks with verifiable answers\n3. **Rejection Sampling**: Filter for only the best outputs to create refined training data\n4. **Diverse RL**: Broaden to general tasks with mixed reward signals",
        detail: "Each phase builds on the previous one:\n- Phase 1 gives the model basic manners and format\n- Phase 2 develops deep reasoning on problems where you can check the answer (2+2 either equals 4 or it doesn't)\n- Phase 3 is quality control — generate many responses, keep only the best, retrain\n- Phase 4 extends reasoning to tasks where correctness isn't easily verified (creative writing, open-ended questions)\n\nThis systematic approach achieved remarkable results: 79.8% on AIME (math competition), 97.3% on MATH-500.",
        difficulty: "advanced"
      },
      {
        id: "6-8",
        type: "analogy",
        front: "Biology Analogy: RLHF is like...",
        back: "RLHF is like directed evolution in the lab. In directed evolution, you: (1) Generate a library of protein variants, (2) Screen them for desired activity, (3) Use the best performers as templates for the next round. In RLHF: (1) The LLM generates responses, (2) Humans rate them, (3) The model is updated to produce more responses like the top-rated ones.",
        detail: "Frances Arnold won the Nobel Prize for directed evolution of enzymes. The parallel to RLHF is deep:\n- Random mutagenesis → model generating diverse responses\n- Screening for activity → human preference ranking\n- Selection and amplification → RL optimization toward preferred outputs\n- Multiple rounds of evolution → iterative RLHF training\n\nJust as directed evolution doesn't require understanding protein folding physics, RLHF doesn't require understanding how the model \"thinks\" — you just need a good selection (reward) signal.",
        difficulty: "intermediate"
      },
      {
        id: "6-9",
        type: "concept",
        front: "What is KL Divergence in the context of LLM training?",
        back: "KL divergence measures how much the model's behavior has changed from its original state. During RL training, a KL penalty prevents the model from changing too drastically — keeping it \"close\" to the pretrained version while still improving. It's a safety leash.",
        detail: "Without a KL penalty, RL training can go off the rails: the model might find degenerate strategies to maximize rewards (like repeating \"I'm very helpful!\" endlessly, which scores well on helpfulness metrics but is useless). The KL penalty says: \"improve, but don't become a completely different model.\" It measures the statistical distance between the original and updated model's output distributions. Too much change → high penalty → training pulls back.",
        difficulty: "advanced"
      },
      {
        id: "6-10",
        type: "quiz",
        question: "What is the key advantage of GRPO over traditional RLHF with PPO?",
        options: [
          "It uses more human feedback",
          "It doesn't need a separate reward model — it compares responses within a group",
          "It trains faster by using larger models",
          "It only works with text, not code"
        ],
        correct: 1,
        explanation: "GRPO eliminates the need for a separate reward model by generating multiple responses per prompt and comparing them relative to each other within the group. This simplifies the training pipeline and works especially well for tasks with verifiable answers (math, coding) where you can automatically compute rewards."
      }
    ]
  },
  {
    id: 7,
    title: "The Hugging Face Ecosystem",
    subtitle: "Tools of the trade for modern AI",
    color: "amber",
    icon: "package",
    cards: [
      {
        id: "7-1",
        type: "concept",
        front: "What is the Transformers library?",
        back: "Transformers is Hugging Face's core Python library. It provides thousands of pretrained models that you can download and use in a few lines of code. It's like having a universal adapter — one consistent interface for GPT, BERT, Llama, Whisper, ViT, and hundreds of other models.",
        detail: "The key design principle: \"Auto\" classes that automatically detect the right model type. AutoTokenizer.from_pretrained('bert-base') loads BERT's tokenizer. AutoModelForSequenceClassification.from_pretrained('bert-base') loads BERT for classification. Swap 'bert-base' for 'gpt2' or 'meta-llama/Llama-3' and the same code works. This standardization is what makes the ecosystem so powerful — you can experiment with different models without rewriting your code.",
        difficulty: "beginner"
      },
      {
        id: "7-2",
        type: "concept",
        front: "What is the Datasets library?",
        back: "The Datasets library provides efficient access to thousands of public datasets. It uses memory mapping (reading data directly from disk without loading it all into RAM) and Apache Arrow format for speed. You can load, process, and share datasets easily.",
        detail: "Key features:\n- **Memory mapping**: Process datasets larger than your RAM by reading directly from disk\n- **Apache Arrow**: A fast columnar data format (think of it like a highly optimized spreadsheet)\n- **Lazy processing**: Operations like map() and filter() are applied on-the-fly, not all at once\n- **Hub integration**: Load any of 50,000+ public datasets with one line\n\nFor a biologist: it's like having a universal data loader that can handle FASTA files, CSV files, and databases all through the same interface.",
        difficulty: "intermediate"
      },
      {
        id: "7-3",
        type: "concept",
        front: "What is the TRL library?",
        back: "TRL (Transformer Reinforcement Learning) provides tools for the fine-tuning pipeline: SFTTrainer for supervised fine-tuning, and GRPOTrainer/PPOTrainer for reinforcement learning. It's the toolkit for turning base models into helpful assistants.",
        detail: "TRL streamlines what would otherwise be very complex training procedures:\n- **SFTTrainer**: Fine-tune on (instruction, response) pairs with features like dataset packing (combining short examples to fill context windows efficiently)\n- **GRPOTrainer**: Implement Group Relative Policy Optimization with configurable group sizes, reward functions, and KL penalties\n- **Integration**: Works seamlessly with LoRA/QLoRA through the PEFT library, enabling efficient fine-tuning\n\nIt's built on top of the Transformers library, so everything stays in the Hugging Face ecosystem.",
        difficulty: "advanced"
      },
      {
        id: "7-4",
        type: "concept",
        front: "What is Gradio?",
        back: "Gradio is a Python library for building interactive web demos for ML models in minutes. You define inputs, outputs, and a function — Gradio creates a beautiful web interface automatically. No web development knowledge needed.",
        detail: "Gradio makes it easy to share your work. In a few lines of Python, you can create a web app where users type text and see model predictions. You can then host these demos for free on Hugging Face Spaces, making your models accessible to anyone with a web browser. It's like going from a Jupyter notebook to a polished web app in 5 minutes.",
        difficulty: "beginner"
      },
      {
        id: "7-5",
        type: "concept",
        front: "What is Argilla?",
        back: "Argilla is a platform for data annotation and curation. It helps teams label, review, and improve datasets — crucial because model quality depends heavily on data quality. Think of it as a specialized tool for building high-quality training datasets.",
        detail: "Data quality is arguably MORE important than model architecture. A well-curated dataset of 10,000 examples can outperform a sloppy dataset of 1 million. Argilla provides:\n- Annotation interfaces for various NLP tasks\n- Collaboration features for team annotation\n- Integration with Hugging Face Hub\n- Tools for gathering human feedback (essential for RLHF)\n\nIt's the \"lab equipment\" for data — just as you need good instruments for good experiments, you need good annotation tools for good AI training data.",
        difficulty: "intermediate"
      },
      {
        id: "7-6",
        type: "concept",
        front: "What is the Accelerate library?",
        back: "Accelerate handles the complexity of training on multiple GPUs or across multiple machines. You write normal training code, and Accelerate distributes it across available hardware. It makes scaling from 1 GPU to 64 GPUs nearly painless.",
        detail: "Training large models requires splitting the work across multiple GPUs. Without Accelerate, you'd need to manage: which GPU holds which part of the model, how to split batches across GPUs, how to synchronize gradients, how to handle different hardware configurations... Accelerate abstracts all of this. You write your code for a single GPU, add a few lines of Accelerate code, and it handles the distribution.",
        difficulty: "advanced"
      },
      {
        id: "7-7",
        type: "quiz",
        question: "You want to try out a state-of-the-art language model on your own text data. What's the easiest way?",
        options: [
          "Write a Transformer model from scratch in Python",
          "Use Hugging Face's pipeline() — one line of code to load and use any model",
          "Contact the model's authors and ask for access",
          "Collect millions of text examples and train your own model"
        ],
        correct: 1,
        explanation: "Hugging Face's pipeline() function is the fastest path. For example: pipeline('text-generation', model='gpt2')('Hello, world') — that's it! The pipeline handles downloading the model, tokenization, inference, and postprocessing. You can swap in any of 500,000+ models from the Hub."
      }
    ]
  },
  {
    id: 8,
    title: "Putting It All Together",
    subtitle: "The complete picture of modern LLMs",
    color: "purple",
    icon: "layers",
    cards: [
      {
        id: "8-1",
        type: "concept",
        front: "The Complete LLM Training Pipeline",
        back: "Modern LLMs go through multiple training stages:\n1. **Pretraining**: Learn language from trillions of words (self-supervised)\n2. **Supervised Fine-Tuning (SFT)**: Learn to follow instructions from curated examples\n3. **RLHF/DPO/GRPO**: Align with human preferences using feedback\n4. **Evaluation**: Benchmark against standard tests",
        detail: "Each stage is like a phase of education:\n1. Pretraining = childhood language acquisition (learning language itself)\n2. SFT = school/university (learning to answer questions, follow instructions)\n3. RLHF = professional training (learning what makes a response actually GOOD)\n4. Evaluation = exams (measuring performance on standardized tests)\n\nStage 1 costs millions of dollars. Stage 2 costs thousands. Stage 3 costs tens of thousands. Each stage builds on the previous one. The most expensive part (pretraining) only needs to happen once — then the model can be fine-tuned for many different tasks.",
        difficulty: "intermediate"
      },
      {
        id: "8-2",
        type: "concept",
        front: "What are \"emergent abilities\" in LLMs?",
        back: "Emergent abilities are capabilities that suddenly appear as models get larger, without being explicitly trained for them. Below a certain model size, the ability doesn't exist. Above it, it appears seemingly out of nowhere. Examples: few-shot learning, chain-of-thought reasoning, code generation.",
        detail: "This is one of the most debated phenomena in AI. A model with 10B parameters can't do multi-step math. A model with 100B parameters can. Nothing changed about the training — just the scale. It's like phase transitions in chemistry: water goes from liquid to gas at a specific temperature, with a sudden qualitative change. These emergent abilities make scaling predictions difficult — you can't always predict what a bigger model will be able to do.",
        difficulty: "intermediate"
      },
      {
        id: "8-3",
        type: "concept",
        front: "What is \"few-shot learning\"?",
        back: "Few-shot learning means the model can perform a new task after seeing just a few examples in the prompt. You don't need to fine-tune — you just show it examples. \"Translate English to French: sea otter → loutre de mer, cat → chat, dog → \" The model outputs \"chien.\"",
        detail: "This ability shocked the AI community. GPT-3 demonstrated that a sufficiently large model can learn entirely new tasks from just a handful of examples provided in the prompt — no gradient updates, no fine-tuning. Zero-shot = no examples, just an instruction. One-shot = one example. Few-shot = a handful of examples. This is possible because the model has already learned so many patterns during pretraining that it can quickly generalize from examples.",
        difficulty: "intermediate"
      },
      {
        id: "8-4",
        type: "concept",
        front: "What is \"chain-of-thought\" reasoning?",
        back: "Chain-of-thought (CoT) prompting tells the model to \"think step by step\" before giving an answer. This dramatically improves performance on reasoning tasks. Instead of jumping to the answer, the model breaks down the problem — and each step provides context for the next.",
        detail: "Without CoT: \"What's 17 × 24?\" → \"408\" (often wrong)\nWith CoT: \"What's 17 × 24? Let's think step by step.\" → \"17 × 24 = 17 × 20 + 17 × 4 = 340 + 68 = 408\" (more reliable)\n\nThis works because the model generates intermediate reasoning tokens that serve as \"working memory.\" Each step of reasoning becomes context for the next step. It's like how you'd solve a complex problem on paper rather than in your head — externalizing the reasoning process helps. DeepSeek R1 takes this further by learning to do CoT automatically through RL training.",
        difficulty: "intermediate"
      },
      {
        id: "8-5",
        type: "concept",
        front: "How much compute does training require?",
        back: "Training a frontier LLM is extremely expensive. GPT-4 reportedly cost $100M+ to train. Even smaller models need thousands of GPU-hours. This is why pretrained models and efficient fine-tuning (LoRA) are so important — not everyone can afford to train from scratch.",
        detail: "Training costs scale with three factors:\n- **Parameters**: More parameters = more computation per training step\n- **Data**: More training data = more steps\n- **Hardware**: Training GPT-4 scale models requires thousands of high-end GPUs running for months\n\nThis creates a concentration of power: only a handful of organizations can afford to pretrain frontier models. But fine-tuning democratizes access — you can adapt a pretrained model for your specific needs for hundreds of dollars instead of millions. This is why the open-source model movement (Llama, Mistral, etc.) is so important.",
        difficulty: "intermediate"
      },
      {
        id: "8-6",
        type: "concept",
        front: "What is Model Distillation?",
        back: "Distillation transfers knowledge from a large \"teacher\" model to a smaller \"student\" model. The student is trained to mimic the teacher's outputs. The result: a small model that performs much better than if it had been trained independently at that size.",
        detail: "DeepSeek demonstrated this powerfully: they distilled their 671B-parameter R1 model into variants from 1.5B to 70B parameters. The distilled 7B model outperformed many larger models. How? The student doesn't just learn from correct answers — it learns from the teacher's probability distributions over ALL possible next tokens. This \"soft\" training signal contains much more information than hard labels alone. It's like learning from an expert who explains their reasoning, not just their conclusions.",
        difficulty: "advanced"
      },
      {
        id: "8-7",
        type: "concept",
        front: "Choosing the Right Architecture for the Task",
        back: "**Need to classify text?** → Encoder model (BERT, ModernBERT)\n**Need to generate text?** → Decoder model (Llama, GPT)\n**Need to transform text?** → Encoder-decoder (T5, BART)\n**Need it cheap/fast?** → Small model + fine-tuning\n**Need max quality?** → Large model + few-shot prompting",
        detail: "The modern trend: decoder-only models (like Llama and GPT) have become the default for most tasks because they're flexible enough to handle classification, generation, and transformation through prompting. But for specific tasks like NER or classification at scale, specialized encoder models can be faster and cheaper. The right choice depends on your constraints: speed, cost, quality, and task type.",
        difficulty: "intermediate"
      },
      {
        id: "8-8",
        type: "concept",
        front: "What are \"Scaling Laws\"?",
        back: "Scaling laws are mathematical relationships showing that LLM performance improves predictably as you increase three things: model size (parameters), dataset size (tokens), and compute (GPU-hours). Performance follows a power law — steady, predictable gains with scale.",
        detail: "Discovered by Kaplan et al. (2020) at OpenAI, scaling laws show that loss (error rate) decreases as a smooth function of compute, data, and parameters. This means you can predict how well a model will perform before training it — just know the scale. These laws have driven the \"bigger is better\" paradigm in AI. However, there's an ongoing debate about whether scaling alone is sufficient for achieving true intelligence, or whether architectural innovations are also needed.",
        difficulty: "advanced"
      },
      {
        id: "8-9",
        type: "analogy",
        front: "The Complete LLM Analogy: From DNA to Organism",
        back: "**Architecture** = genome layout (where genes go)\n**Parameters** = nucleotide sequence (specific values)\n**Training data** = environment during development\n**Pretraining** = embryonic development (building the foundation)\n**Fine-tuning** = cell differentiation (specialization)\n**RLHF** = immune system maturation (learning what's helpful vs harmful)\n**Inference** = the mature organism functioning in the world",
        detail: "This analogy captures the key insight: just as an organism is shaped by both its genome (architecture + parameters) and its environment (training data), an LLM is a product of its design choices and the data it was trained on. And just as you can't understand an organism by looking at any single gene, you can't understand an LLM by looking at any single parameter. The behavior emerges from the interaction of billions of components.",
        difficulty: "intermediate"
      },
      {
        id: "8-10",
        type: "quiz",
        question: "A molecular biology lab wants to use AI to analyze research papers, extract gene names, and summarize findings. What combination of tools would you recommend?",
        options: [
          "Train a model from scratch on biology papers",
          "Use a pretrained model with NER for gene extraction + a separate model for summarization via the Hugging Face pipeline",
          "Use a single decoder model for everything and hope for the best",
          "Manually read each paper — AI isn't ready for this"
        ],
        correct: 1,
        explanation: "The Hugging Face ecosystem provides pretrained models specifically fine-tuned for biomedical NER (like BioBERT) that can extract gene names, plus models for summarization. Using the pipeline() function, you can chain these together efficiently. This is a real-world use case where transfer learning shines — specialized bio-models exist and work well!"
      }
    ]
  }
];

export default chapters;
