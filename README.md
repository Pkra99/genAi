# Custom JavaScript Tokenizer

This app demonstrates a JavaScript tokenizer to train a vocabulary from text and then perform encoding (text-to-integers) and decoding (integers-to-text).

---
![Project Demo Image](./assets/demo.png)

## How to test this

- simply open live server or if you are lazy [Click this](https://pkra99.github.io/genAi/)

## Features

-   **Dynamic Vocabulary Training**: Learn a vocabulary from any provided text.
-   **Text Encoding/Decoding**: Convert text to integer sequences and back again.
-   **Special Token Handling**: Natively supports common tokens like `<pad>`, `<unk>`, `<sos>`, and `<eos>`.
-   **Unknown Token Management**: Handles words outside the vocabulary by mapping them to the `<unk>` token.
-   **Interactive UI**: A clean interface for real-time training and testing.

---

## How It Works

The process is a simple three-step flow:

1.  **Train Tokenizer**: Paste text and click "Train Tokenizer." The app processes the text to identify unique words (tokens) and assigns each a unique ID, displaying the resulting vocabulary.
2.  **Encode Text**: Once trained, enter a sentence to see it converted into a sequence of corresponding vocabulary IDs.
3.  **Decode Sequence**: Enter a comma-separated sequence of IDs to convert it back into the original text.

---

## Code Overview

The core logic is in the `CustomTokenizer` class within the tokenizer.js file.
Simple html and javascript no library or framework needed.

### Key Methods:

-   `constructor()`: Initializes the tokenizer and pre-loads special tokens.
-   `train(text)`: Builds the vocabulary by mapping unique words from a text string to integers.
-   `encode(text)`: Converts a string to an integer array using the learned vocabulary.
-   `decode(sequence)`: Converts an integer array back to a string.
-   `_tokenize(text)`: A helper method for splitting text into an array of tokens.