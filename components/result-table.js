console.log('ResultTable component loaded');
class ResultTable extends HTMLElement {
    constructor() {
        super();
        this._data = null;
    }

    set data(value) {
        this._data = value;
        this.render();
    }

    get data() {
        return this._data;
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
    }

    render() {
        if (!this._data) {
            this.shadowRoot.innerHTML = `
                <style>
                    :host { display: block; }
                    .skeleton { 
                        background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
                        background-size: 200% 100%;
                        animation: loading 1.5s infinite;
                        border-radius: 4px;
                        height: 20px;
                        margin: 10px 0;
                    }
                    @keyframes loading {
                        0% { background-position: 200% 0; }
                        100% { background-position: -200% 0; }
                    }
                </style>
                <div class="skeleton" style="height: 200px; border-radius: 16px;"></div>
            `;
            return;
        }
        
        const { id, name, designation, department, mobile, journeyMode, arrivalDate, arrivalTime, departureDate, departureTime, isActive } = this._data;
        
        const statusColor = isActive ? 'green' : 'red';
        const statusText = isActive ? 'Active' : 'Inactive';
        const nameColor = isActive ? '#059669' : '#dc2626';

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(30px) scale(0.98); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .card {
                    background: linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.95) 100%);
                    backdrop-filter: blur(24px);
                    border: 1px solid rgba(226, 232, 240, 0.8);
                    box-shadow: 
                        0 25px 50px -12px rgba(0, 0, 0, 0.15),
                        0 0 0 1px rgba(255, 255, 255, 0.5) inset,
                        0 -20px 60px -20px rgba(14, 165, 233, 0.1) inset;
                    border-radius: 24px;
                    overflow: hidden;
                    position: relative;
                }
                .card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    background: linear-gradient(90deg, #0ea5e9, #0284c7, #06b6d4);
                    z-index: 1;
                }
                .badge {
                    background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
                    border: 1px solid #7dd3fc;
                    box-shadow: 0 2px 4px -1px rgba(14, 165, 233, 0.2);
                }
                .avatar {
                    background: linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%);
                    box-shadow: 
                        0 10px 25px -5px rgba(14, 165, 233, 0.4),
                        0 0 0 4px rgba(14, 165, 233, 0.1);
                }
                .row-card {
                    background: rgba(255, 255, 255, 0.6);
                    border: 1px solid rgba(226, 232, 240, 0.6);
                    border-radius: 16px;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    overflow: hidden;
                    backdrop-filter: blur(8px);
                }
                .row-card:hover {
                    background: rgba(255, 255, 255, 0.98);
                    border-color: rgba(14, 165, 233, 0.4);
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px -5px rgba(14, 165, 233, 0.2);
                }
                .label {
                    color: #64748b;
                    font-size: 0.75rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    margin-bottom: 0.5rem;
                }
                .value {
                    color: #0f172a;
                    font-weight: 600;
                    font-size: 1.125rem;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }
                .icon-box {
                    width: 36px;
                    height: 36px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .icon-primary { background: linear-gradient(135deg, #e0f2fe, #bae6fd); }
                .icon-secondary { background: linear-gradient(135deg, #cffafe, #a5f3fc); }
                .icon-neutral { background: linear-gradient(135deg, #f1f5f9, #e2e8f0); }
                .status-badge {
                    background: linear-gradient(135deg, ${isActive ? '#dcfce7' : '#fee2e2'} 0%, ${isActive ? '#bbf7d0' : '#fecaca'} 100%);
                    border: 1px solid ${isActive ? '#86efac' : '#fca5a5'};
                    box-shadow: 0 2px 8px -2px ${isActive ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'};
                }
                .status-dot {
                    box-shadow: 0 0 8px 2px ${isActive ? 'rgba(34, 197, 94, 0.5)' : 'rgba(239, 68, 68, 0.5)'};
                }
                .print-btn {
                    background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
                    color: white;
                    padding: 0.625rem 1.25rem;
                    border-radius: 12px;
                    font-weight: 600;
                    font-size: 0.875rem;
                    border: none;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    box-shadow: 0 4px 14px -2px rgba(14, 165, 233, 0.4);
                }
                .print-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px -4px rgba(14, 165, 233, 0.5);
                }
                .header-glow {
                    background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e0f2fe 100%);
                    position: relative;
                    overflow: hidden;
                }
                .header-glow::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 1px;
                    background: linear-gradient(90deg, transparent, rgba(14, 165, 233, 0.3), transparent);
                }
            </style>
            
            <div class="card max-w-4xl mx-auto">
                <!-- Header -->
                <div class="header-glow px-8 py-8">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-5">
                            <div class="avatar w-20 h-20 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
                                ${name.charAt(0)}
                            </div>
                            <div>
                                <h2 class="text-3xl font-bold mb-1" style="color: ${nameColor};">${name}</h2>
                                <div class="flex items-center gap-3 mt-2">
                                    <span class="badge inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold text-primary-700">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 6px;">
                                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                        </svg>
                                        ${id}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div class="text-right hidden sm:block">
                            <div class="status-badge inline-flex items-center gap-2 px-4 py-2 rounded-full">
                                <span class="status-dot w-2.5 h-2.5 bg-${statusColor}-500 rounded-full animate-pulse"></span>
                                <span class="text-${statusColor}-700 font-semibold text-sm">${statusText}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Details Grid -->
                <div class="p-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div class="row-card p-5">
                        <div class="label">Designation</div>
                        <div class="value">
                            <div class="icon-box icon-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                </svg>
                            </div>
                            <span class="text-slate-700" style="font-size: 0.95rem;">${designation}</span>
                        </div>
                    </div>

                    <div class="row-card p-5">
                        <div class="label">Department</div>
                        <div class="value">
                            <div class="icon-box icon-secondary">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                            </div>
                            <span class="text-slate-700">${department}</span>
                        </div>
                    </div>

                    <div class="row-card p-5">
                        <div class="label">Mobile</div>
                        <div class="value">
                            <div class="icon-box icon-neutral">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                </svg>
                            </div>
                            <span class="text-slate-600">${mobile || 'N/A'}</span>
                        </div>
                    </div>

                    <div class="row-card p-5">
                        <div class="label">Journey Mode</div>
                        <div class="value">
                            <div class="icon-box icon-neutral">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M17 8l4-4-4-4"></path>
                                    <path d="M3 12v9a3 3 0 0 0 3 3h12"></path>
                                    <path d="M21 4H10a4 4 0 0 0-4 4v2"></path>
                                </svg>
                            </div>
                            <span class="text-slate-600">${journeyMode}</span>
                        </div>
                    </div>

                    <div class="row-card p-5">
                        <div class="label">Arrival</div>
                        <div class="value">
                            <div class="icon-box icon-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                            </div>
                            <span class="text-slate-600" style="font-size: 0.95rem;">${this.formatDateTime(arrivalDate, arrivalTime)}</span>
                        </div>
                    </div>

                    <div class="row-card p-5">
                        <div class="label">Departure</div>
                        <div class="value">
                            <div class="icon-box icon-secondary">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                            </div>
                            <span class="text-slate-600" style="font-size: 0.95rem;">${this.formatDateTime(departureDate, departureTime)}</span>
                        </div>
                    </div>
                </div>

                <!-- Footer -->
                <div class="px-8 py-5 bg-gradient-to-r from-slate-50 via-white to-slate-50 border-t border-slate-100 flex justify-between items-center">
                    <span class="text-sm text-slate-400 font-medium">Last updated: Just now</span>
                    <button onclick="window.print()" class="print-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="6 9 6 2 18 2 18 9"></polyline>
                            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                            <rect x="6" y="14" width="12" height="8"></rect>
                        </svg>
                        Print Record
                    </button>
                </div>
            </div>
        `;
    }

    formatDateTime(date, time) {
        if (!date && !time) return 'N/A';
        if (!date) return time || 'N/A';
        
        try {
            const dateObj = new Date(date);
            const formattedDate = dateObj.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
            return time ? `${formattedDate}, ${time}` : formattedDate;
        } catch (e) {
            return `${date}${time ? ', ' + time : ''}`;
        }
    }
}

customElements.define('custom-result-table', ResultTable);
