
console.log('SearchCard component loaded');
class SearchCard extends HTMLElement {
    constructor() {
        super();
        this.searchId = '';
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
        this.attachEventListeners();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .search-wrapper {
                    max-width: 700px;
                    margin: 0 auto;
                }
                .search-box {
                    position: relative;
                    display: flex;
                    align-items: center;
                    background: rgba(255, 255, 255, 0.95);
                    border: 2px solid #e2e8f0;
                    border-radius: 16px;
                    padding: 6px;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
                }
                .search-box:focus-within {
                    border-color: #6366f1;
                    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1), 0 10px 25px -5px rgba(99, 102, 241, 0.15);
                }
                .search-icon {
                    position: absolute;
                    left: 20px;
                    color: #94a3b8;
                    pointer-events: none;
                }
                input {
                    flex: 1;
                    padding: 16px 16px 16px 52px;
                    border: none;
                    background: transparent;
                    font-size: 16px;
                    color: #1e293b;
                    outline: none;
                }
                input::placeholder {
                    color: #94a3b8;
                }
                button {
                    padding: 12px 28px;
                    background: #6366f1;
                    color: white;
                    font-weight: 600;
                    font-size: 15px;
                    border: none;
                    border-radius: 12px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                button:hover {
                    background: #4f46e5;
                    transform: translateY(-1px);
                }
                button:active {
                    transform: translateY(0);
                }
                .hint {
                    margin-top: 12px;
                    text-align: center;
                }
                .hint span {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 6px 14px;
                    background: rgba(255, 255, 255, 0.7);
                    border: 1px solid #e2e8f0;
                    border-radius: 20px;
                    font-size: 12px;
                    color: #64748b;
                }
                .kbd {
                    padding: 2px 8px;
                    background: #f1f5f9;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    font-family: monospace;
                    font-size: 11px;
                    color: #475569;
                }
            </style>
            <div class="search-wrapper">
                <div class="search-box">
                    <div class="search-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.35-4.35"></path>
                        </svg>
                    </div>
                    <input 
                        type="text" 
                        id="searchInput"
                        placeholder="Search by Employee ID" 
                        autocomplete="off"
                    >
                    <button id="searchBtn">
                        Search
                    </button>
                </div>
                <div class="hint">
                    <span>
                        Try: EMP001, EMP002, EMP003 or press <span class="kbd">Ctrl K</span>
                    </span>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        const input = this.shadowRoot.getElementById('searchInput');
        const button = this.shadowRoot.getElementById('searchBtn');

        const triggerSearch = () => {
            const value = input.value.trim();
            if (value) {
                // Dispatch custom event
                const searchEvent = new CustomEvent('search-triggered', {
                    detail: { searchId: value },
                    bubbles: true,
                    composed: true
                });
                this.dispatchEvent(searchEvent);
                console.log('Search triggered with ID:', value); // Debug log
            }
        };

        button.addEventListener('click', triggerSearch);

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                triggerSearch();
            }
        });

        input.addEventListener('input', (e) => {
            this.searchId = e.target.value;
        });
    }
}

customElements.define('custom-search-card', SearchCard);
