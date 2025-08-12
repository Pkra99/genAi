class CustomTokenizer {
            constructor() {
                //special tokens.
                this.specialTokens = ['<pad>', '<unk>', '<sos>', '<eos>'];
                this.vocab = new Map();
                this.inverseVocab = new Map();
                this.unkToken = '<unk>'; // The token for unknown words.
                this.initVocab();
            }

            // initialize vocabulary with the special tokens.
            initVocab() {
                this.vocab.clear();
                this.inverseVocab.clear();
                this.specialTokens.forEach((token, index) => {
                    this.vocab.set(token, index);
                    this.inverseVocab.set(index, token);
                });
            }

            // Splits a text into a list of basic tokens.
            tokenize(text) {
                if (!text) return [];
                return text.toLowerCase().split(/[^a-z0-9']+/).filter(Boolean);
            }

            // train on the vocabulary
            train(text) {
                this.initVocab(); // Reset the vocabulary 

                const tokens = this.tokenize(text);
                const uniqueTokens = [...new Set(tokens)];
                
                let nextId = this.vocab.size;
                uniqueTokens.forEach(token => {
                    if (!this.vocab.has(token)) {
                        this.vocab.set(token, nextId);
                        this.inverseVocab.set(nextId, token);
                        nextId++;
                    }
                });
            }

            // Converts a text string into a list of numbers.
            encode(text) {
                const tokens = this.tokenize(text);
                const unkId = this.vocab.get(this.unkToken);

                return tokens.map(token => this.vocab.get(token) ?? unkId);
            }

            // Converts a list of numbers back into a text string.
            decode(sequence) {
                if (!Array.isArray(sequence)) return "";
                
                return sequence
                    .map(id => this.inverseVocab.get(id) ?? this.unkToken)
                    .join(' ');
            }

            // Gets the current vocabulary as a readable string.
            getVocabularyAsString() {
                let vocabString = "Special Tokens:\n";
                this.specialTokens.forEach(token => {
                    vocabString += `${this.vocab.get(token)}: '${token}'\n`;
                });

                vocabString += "\nLearned Tokens:\n";
                for (const [token, id] of this.vocab.entries()) {
                    if (!this.specialTokens.includes(token)) {
                        vocabString += `${id}: '${token}'\n`;
                    }
                }
                return vocabString;
            }
        }

        //UI Logic
        document.addEventListener('DOMContentLoaded', () => {
            const tokenizer = new CustomTokenizer();

            // DOM Elements
            const trainTextEl = document.getElementById('train-text');
            const trainBtn = document.getElementById('train-btn');
            const vocabSection = document.getElementById('vocab-section');
            const vocabDisplay = document.getElementById('vocab-display');
            const interactiveSection = document.getElementById('interactive-section');
            
            const encodeInputEl = document.getElementById('encode-input');
            const encodeBtn = document.getElementById('encode-btn');
            const encodeOutputEl = document.getElementById('encode-output');

            const decodeInputEl = document.getElementById('decode-input');
            const decodeBtn = document.getElementById('decode-btn');
            const decodeOutputEl = document.getElementById('decode-output');
            
            // Set default training text
            trainTextEl.value = "The quick brown fox jumps over the lazy dog. The dog is not amused.";

            // Event Listener for Training
            trainBtn.addEventListener('click', () => {
                const text = trainTextEl.value;
                if (!text.trim()) {
                    alert('Please enter some text to train the tokenizer.');
                    return;
                }
                
                tokenizer.train(text);
                
                // Display vocabulary
                vocabDisplay.textContent = tokenizer.getVocabularyAsString();
                vocabSection.classList.remove('hidden');

                // Enable interactive sections
                interactiveSection.classList.remove('opacity-50', 'pointer-events-none');
                
                // Clear previous results
                encodeInputEl.value = '';
                encodeOutputEl.textContent = '';
                decodeInputEl.value = '';
                decodeOutputEl.textContent = '';
            });

            // Event Listener for Encoding
            encodeBtn.addEventListener('click', () => {
                const text = encodeInputEl.value;
                const encodedSequence = tokenizer.encode(text);
                encodeOutputEl.textContent = `[${encodedSequence.join(', ')}]`;
                
                // For convenience, populate the decode input
                decodeInputEl.value = encodedSequence.join(', ');
                decodeOutputEl.textContent = '';
            });

            // Event Listener for Decoding
            decodeBtn.addEventListener('click', () => {
                const sequenceStr = decodeInputEl.value;
                if (!sequenceStr.trim()) {
                    decodeOutputEl.textContent = 'Please enter a sequence to decode.';
                    return;
                }

                try {
                    const sequence = sequenceStr.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
                    const decodedText = tokenizer.decode(sequence);
                    decodeOutputEl.textContent = decodedText;
                } catch (error) {
                    decodeOutputEl.textContent = 'Error: Invalid sequence format. Please use comma-separated numbers.';
                    console.error("Decoding error:", error);
                }
            });
        });