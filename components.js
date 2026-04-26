// Vidyantra Reusable Components

const Components = {
    showFlashcards() {
        const cards = [
            { q: "What is a Neural Network?", a: "A series of algorithms that endeavors to recognize underlying relationships in a set of data through a process that mimics the way the human brain operates." },
            { q: "What is Backpropagation?", a: "A method used in artificial neural networks to calculate a gradient that is needed in the calculation of the weights to be used in the network." }
        ];
        
        let currentIndex = 0;

        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `
            <div class="modal glass-card">
                <div class="modal-header">
                    <h2>Flashcards</h2>
                    <i class="fas fa-times close-btn" onclick="Components.closeModal()"></i>
                </div>
                <div class="flashcard-container">
                    <div class="flashcard" id="active-card">
                        <div class="card-front">
                            <h3>${cards[0].q}</h3>
                            <p style="margin-top: 2rem; font-size: 0.8rem; color: var(--text-muted);">Click to flip</p>
                        </div>
                        <div class="card-back">
                            <p>${cards[0].a}</p>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn glass" id="prev-card">Previous</button>
                    <span>Card <span id="card-num">1</span> of ${cards.length}</span>
                    <button class="btn glass" id="next-card">Next</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const card = document.getElementById('active-card');
        card.onclick = () => card.classList.toggle('flipped');

        document.getElementById('next-card').onclick = () => {
            currentIndex = (currentIndex + 1) % cards.length;
            this.updateCard(cards[currentIndex], currentIndex + 1);
        };

        document.getElementById('prev-card').onclick = () => {
            currentIndex = (currentIndex - 1 + cards.length) % cards.length;
            this.updateCard(cards[currentIndex], currentIndex + 1);
        };
    },

    updateCard(data, num) {
        const card = document.getElementById('active-card');
        card.classList.remove('flipped');
        setTimeout(() => {
            card.querySelector('.card-front h3').innerText = data.q;
            card.querySelector('.card-back p').innerText = data.a;
            document.getElementById('card-num').innerText = num;
        }, 300);
    },

    generateSummary() {
        const btn = document.getElementById('summary-gen-btn');
        const originalHtml = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Analyzing Video...`;
        
        setTimeout(() => {
            btn.innerHTML = `<i class="fas fa-check"></i> Summary Ready`;
            this.showSummary();
            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
            }, 3000);
        }, 2000);
    },

    showSummary() {
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `
            <div class="modal glass-card" style="max-width: 800px;">
                <div class="modal-header">
                    <h2>Topic Summary</h2>
                    <i class="fas fa-times close-btn" onclick="Components.closeModal()"></i>
                </div>
                <div class="modal-body" style="line-height: 1.6;">
                    <h3>Key Takeaways</h3>
                    <ul style="margin: 1rem 0 2rem 1.5rem;">
                        <li>Understanding the mathematical foundations of learning.</li>
                        <li>The role of activation functions in non-linear mappings.</li>
                        <li>Optimization techniques like Adam and SGD.</li>
                    </ul>
                    <h3>Core Definitions</h3>
                    <p>Artificial Intelligence is the simulation of human intelligence processes by machines, especially computer systems. These processes include learning, reasoning, and self-correction.</p>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    },

    showMindMap() {
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `
            <div class="modal glass-card" style="max-width: 900px; width: 90%;">
                <div class="modal-header">
                    <h2>Interactive Mind Map</h2>
                    <i class="fas fa-times close-btn" onclick="Components.closeModal()"></i>
                </div>
                <div class="modal-body" style="height: 500px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                    <div id="mindmap-detail" style="margin-bottom: 2rem; padding: 1rem; border-radius: 8px; background: rgba(79, 70, 229, 0.1); border: 1px solid var(--primary); font-size: 0.9rem; min-height: 60px; width: 100%; text-align: center;">
                        Click a node to see topic details.
                    </div>
                    <svg width="600" height="300" viewBox="0 0 600 300">
                        <!-- Connections -->
                        <line x1="300" y1="150" x2="300" y2="80" stroke="var(--glass-border)" stroke-width="2" />
                        <line x1="300" y1="150" x2="450" y2="150" stroke="var(--glass-border)" stroke-width="2" />
                        <line x1="300" y1="150" x2="150" y2="150" stroke="var(--glass-border)" stroke-width="2" />

                        <!-- Nodes -->
                        <g class="node" onclick="Components.showNodeDetail('AI Core', 'The central concepts of Artificial Intelligence, including problem-solving and logic.')" style="cursor: pointer;">
                            <circle cx="300" cy="150" r="45" fill="var(--primary)" fill-opacity="0.2" stroke="var(--primary)" stroke-width="2" />
                            <text x="300" y="155" text-anchor="middle" fill="white" font-weight="bold">AI</text>
                        </g>
                        
                        <g class="node" onclick="Components.showNodeDetail('Machine Learning', 'A subset of AI focused on building systems that learn from data.')" style="cursor: pointer;">
                            <circle cx="300" cy="60" r="30" fill="var(--secondary)" fill-opacity="0.2" stroke="var(--secondary)" stroke-width="2" />
                            <text x="300" y="65" text-anchor="middle" fill="white" font-size="12">ML</text>
                        </g>

                        <g class="node" onclick="Components.showNodeDetail('Natural Language Processing', 'Techniques for teaching computers to understand and process human language.')" style="cursor: pointer;">
                            <circle cx="480" cy="150" r="30" fill="var(--accent)" fill-opacity="0.2" stroke="var(--accent)" stroke-width="2" />
                            <text x="480" y="155" text-anchor="middle" fill="white" font-size="12">NLP</text>
                        </g>

                        <g class="node" onclick="Components.showNodeDetail('Computer Vision', 'The field of AI that enables computers to interpret and understand the visual world.')" style="cursor: pointer;">
                            <circle cx="120" cy="150" r="30" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="2" />
                            <text x="120" y="155" text-anchor="middle" fill="white" font-size="12">Vision</text>
                        </g>
                    </svg>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    },

    showNodeDetail(title, desc) {
        const detail = document.getElementById('mindmap-detail');
        detail.style.opacity = '0';
        setTimeout(() => {
            detail.innerHTML = `<strong>${title}:</strong> ${desc}`;
            detail.style.opacity = '1';
        }, 200);
    },

    startSudoku() {
        const levels = [
            {
                grid: [
                    [1, 0, 3, 0],
                    [0, 0, 0, 2],
                    [3, 0, 0, 0],
                    [0, 4, 0, 1]
                ],
                solution: [
                    [1, 2, 3, 4],
                    [4, 3, 1, 2],
                    [3, 1, 2, 4],
                    [2, 4, 4, 1] // Wait, 4x4 Sudoku logic: rows/cols 1-4.
                ]
            }
        ];
        
        // Correct solution for a 4x4:
        // 1 2 | 3 4
        // 3 4 | 1 2
        // ---------
        // 2 1 | 4 3
        // 4 3 | 2 1
        
        const puzzle = {
            grid: [
                [1, 0, 0, 4],
                [0, 0, 2, 0],
                [0, 1, 0, 0],
                [4, 0, 0, 2]
            ],
            solution: [
                [1, 2, 3, 4],
                [3, 4, 2, 1],
                [2, 1, 4, 3],
                [4, 3, 1, 2]
            ]
        };

        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `
            <div class="modal glass-card" style="max-width: 500px;">
                <div class="modal-header">
                    <div>
                        <h2 style="margin-bottom: 0.25rem;">Mini Sudoku</h2>
                        <p style="font-size: 0.8rem; color: var(--text-muted);">Fill 1-4 in every row, column, and 2x2 block.</p>
                    </div>
                    <i class="fas fa-times close-btn" onclick="Components.closeModal()"></i>
                </div>
                <div class="sudoku-grid" id="sudoku-board">
                    ${puzzle.grid.flatMap((row, r) => row.map((cell, c) => `
                        <div class="sudoku-cell ${cell !== 0 ? 'fixed' : ''}" data-row="${r}" data-col="${c}">
                            ${cell !== 0 ? cell : `<input type="number" min="1" max="4" oninput="this.value=this.value.slice(0,1)">`}
                        </div>
                    `)).join('')}
                </div>
                <div id="sudoku-feedback" style="text-align: center; height: 24px; margin-bottom: 1rem; font-weight: 600;"></div>
                <div class="modal-footer" style="justify-content: center; gap: 1rem;">
                    <button class="btn btn-primary" onclick="Components.checkSudoku()">Check Solution</button>
                    <button class="btn glass" onclick="Components.closeModal()">Give Up</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        this.currentSudoku = puzzle;
    },

    checkSudoku() {
        const board = document.getElementById('sudoku-board');
        const cells = board.querySelectorAll('.sudoku-cell');
        const feedback = document.getElementById('sudoku-feedback');
        let isCorrect = true;
        let isComplete = true;

        cells.forEach(cell => {
            const r = cell.dataset.row;
            const c = cell.dataset.col;
            const val = cell.classList.contains('fixed') ? 
                this.currentSudoku.grid[r][c] : 
                parseInt(cell.querySelector('input').value);

            if (!val) {
                isComplete = false;
            } else if (val !== this.currentSudoku.solution[r][c]) {
                isCorrect = false;
            }
        });

        if (!isComplete) {
            feedback.style.color = "var(--warning)";
            feedback.innerText = "Please fill all cells!";
        } else if (isCorrect) {
            feedback.style.color = "var(--success)";
            feedback.innerText = "🎉 Perfect! Brain refreshed.";
            setTimeout(() => this.closeModal(), 2000);
        } else {
            feedback.style.color = "var(--error)";
            feedback.innerText = "Something isn't right. Try again!";
            board.classList.add('shake');
            setTimeout(() => board.classList.remove('shake'), 500);
        }
    },

    startWordPuzzle() {
        const words = [
            { word: "ALGORITHM", hint: "A step-by-step procedure for solving a problem." },
            { word: "VARIABLE", hint: "A storage location paired with an associated symbolic name." },
            { word: "DATABASE", hint: "An organized collection of structured information." },
            { word: "NETWORK", hint: "A group of two or more computer systems linked together." },
            { word: "ENCRYPTION", hint: "The process of converting information into a secret code." }
        ];
        
        const gameData = words[Math.floor(Math.random() * words.length)];
        const scrambled = gameData.word.split('').sort(() => Math.random() - 0.5).join('');

        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `
            <div class="modal glass-card" style="text-align: center; max-width: 600px;">
                <div class="modal-header">
                    <h2>Word Scramble</h2>
                    <i class="fas fa-times close-btn" onclick="Components.closeModal()"></i>
                </div>
                <p style="color: var(--text-muted); margin-bottom: 1rem;">Unscramble the word below:</p>
                <div class="scrambled-word">${scrambled}</div>
                <div style="background: rgba(79, 70, 229, 0.1); padding: 1rem; border-radius: 12px; margin-bottom: 2rem;">
                    <i class="fas fa-lightbulb" style="color: var(--warning);"></i> <strong>Hint:</strong> ${gameData.hint}
                </div>
                <input type="text" id="word-guess" class="word-input" placeholder="Type your answer..." autocomplete="off">
                <div id="word-feedback" style="height: 24px; margin-bottom: 1.5rem; font-weight: 600;"></div>
                <div class="modal-footer" style="justify-content: center; gap: 1rem;">
                    <button class="btn btn-primary" onclick="Components.checkWord('${gameData.word}')">Submit Answer</button>
                    <button class="btn glass" onclick="Components.startWordPuzzle()">New Word</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        document.getElementById('word-guess').focus();
        
        // Handle Enter key
        document.getElementById('word-guess').onkeypress = (e) => {
            if (e.key === 'Enter') this.checkWord(gameData.word);
        };
    },

    checkWord(correctWord) {
        const input = document.getElementById('word-guess');
        const feedback = document.getElementById('word-feedback');
        const modal = input.closest('.modal');
        
        if (input.value.toUpperCase() === correctWord) {
            feedback.style.color = "var(--success)";
            feedback.innerText = "✨ Correct! You're a genius.";
            input.style.borderColor = "var(--success)";
            setTimeout(() => this.closeModal(), 1500);
        } else {
            feedback.style.color = "var(--error)";
            feedback.innerText = "Incorrect. Try again!";
            modal.classList.add('shake');
            setTimeout(() => modal.classList.remove('shake'), 500);
            input.value = "";
            input.focus();
        }
    },

    closeModal() {
        const overlay = document.querySelector('.overlay');
        if (overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 300);
        }
    }
};
