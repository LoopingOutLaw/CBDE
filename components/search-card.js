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
                    border: 2px solid #e0f2fe;
                    border-radius: 20px;
                    padding: 6px;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 12px -2px rgba(14, 165, 233, 0.1);
                }
                .search-box:focus-within {
                    border-color: #0ea5e9;
                    box-shadow: 0 0 0 4px rgba(14, 165, 233, 0.1), 0 10px 25px -5px rgba(14, 165, 233, 0.2);
                    transform: translateY(-2px);
                }
                .search-icon {
                    position: absolute;
                    left: 20px;
                    color: #64748b;
                    pointer-events: none;
                }
                input {
                    flex: 1;
                    padding: 16px 16px 16px 52px;
                    border: none;
                    background: transparent;
                    font-size: 16px;
                    font-weight: 500;
                    color: #1e293b;
                    outline: none;
                }
                input::placeholder {
                    color: #94a3b8;
                    font-weight: 400;
                }
                button {
                    padding: 13px 30px;
                    background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
                    color: white;
                    font-weight: 600;
                    font-size: 15px;
                    border: none;
                    border-radius: 14px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    box-shadow: 0 4px 12px -2px rgba(14, 165, 233, 0.4);
                }
                button:hover {
                    background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px -4px rgba(14, 165, 233, 0.5);
                }
                button:active {
                    transform: translateY(0);
                }
                .hint {
                    margin-top: 14px;
                    text-align: center;
                }
                .hint span {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 16px;
                    background: rgba(255, 255, 255, 0.8);
                    border: 1px solid #e0f2fe;
                    border-radius: 24px;
                    font-size: 13px;
                    font-weight: 500;
                    color: #64748b;
                    box-shadow: 0 2px 8px -2px rgba(14, 165, 233, 0.1);
                }
                .kbd {
                    padding: 3px 9px;
                    background: linear-gradient(135deg, #f8fafc, #f1f5f9);
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    font-family: 'Courier New', monospace;
                    font-size: 11px;
                    font-weight: 600;
                    color: #475569;
                    box-shadow: 0 1px 2px rgba(0,0,0,0.05);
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
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.35-4.35"></path>
                        </svg>
                        Search
                    </button>
                </div>
                <div class="hint">
                    <span>
                        Try: CBDE001, CBDE002, CBDE003 or press <span class="kbd">Enter</span>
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
                console.log('Search triggered with ID:', value);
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
