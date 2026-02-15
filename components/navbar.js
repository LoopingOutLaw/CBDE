console.log('Navbar component loaded');
class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                nav {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border-bottom: 1px solid rgba(14, 165, 233, 0.1);
                }
                .user-badge {
                    background: linear-gradient(135deg, #e0f2fe, #bae6fd);
                    border: 1px solid #7dd3fc;
                    color: #075985;
                    padding: 8px 16px;
                    border-radius: 12px;
                    font-weight: 600;
                    font-size: 14px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .admin-badge {
                    background: linear-gradient(135deg, #fef3c7, #fde68a);
                    border: 1px solid #fbbf24;
                    color: #92400e;
                }
                .logout-btn {
                    padding: 8px 12px;
                    background: rgba(239, 68, 68, 0.1);
                    border: 1px solid rgba(239, 68, 68, 0.2);
                    border-radius: 10px;
                    color: #dc2626;
                    font-weight: 600;
                    font-size: 14px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .logout-btn:hover {
                    background: rgba(239, 68, 68, 0.15);
                    transform: translateY(-1px);
                }
                .admin-panel-btn {
                    padding: 8px 16px;
                    background: linear-gradient(135deg, #0ea5e9, #0284c7);
                    border-radius: 10px;
                    color: white;
                    font-weight: 600;
                    font-size: 14px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    box-shadow: 0 2px 8px -2px rgba(14, 165, 233, 0.3);
                }
                .admin-panel-btn:hover {
                    background: linear-gradient(135deg, #0284c7, #0369a1);
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px -2px rgba(14, 165, 233, 0.4);
                }
            </style>
            <nav class="fixed top-0 left-0 right-0 z-50 px-4 py-3">
                <div class="max-w-7xl mx-auto flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-md">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                        </div>
                        <div>
                            <div class="text-sm font-bold text-slate-800">Identity Hunt Nexus</div>
                            <div class="text-xs text-slate-500">Employee Lookup System</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <div class="user-badge" id="userBadge">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            <span id="username">User</span>
                        </div>
                        <button class="admin-panel-btn hidden" id="adminPanelBtn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                                <path d="M2 17l10 5 10-5"></path>
                                <path d="M2 12l10 5 10-5"></path>
                            </svg>
                            Admin Panel
                        </button>
                        <button class="logout-btn" id="logoutBtn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                <polyline points="16 17 21 12 16 7"></polyline>
                                <line x1="21" y1="12" x2="9" y2="12"></line>
                            </svg>
                            Logout
                        </button>
                    </div>
                </div>
            </nav>
        `;
        
        this.setupEventListeners();
        this.updateUserInfo();
    }
    
    setupEventListeners() {
        const logoutBtn = this.shadowRoot.getElementById('logoutBtn');
        const adminPanelBtn = this.shadowRoot.getElementById('adminPanelBtn');
        
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('userRole');
            localStorage.removeItem('username');
            window.location.href = 'login.html';
        });
        
        adminPanelBtn.addEventListener('click', () => {
            window.location.href = 'admin.html';
        });
    }
    
    updateUserInfo() {
        const userRole = localStorage.getItem('userRole');
        const username = localStorage.getItem('username');
        const userBadge = this.shadowRoot.getElementById('userBadge');
        const usernameSpan = this.shadowRoot.getElementById('username');
        const adminPanelBtn = this.shadowRoot.getElementById('adminPanelBtn');
        
        if (username) {
            usernameSpan.textContent = username;
        }
        
        if (userRole === 'admin') {
            userBadge.classList.add('admin-badge');
            adminPanelBtn.classList.remove('hidden');
        }
    }
}

customElements.define('custom-navbar', CustomNavbar);
