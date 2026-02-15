
// Mock employee data
const employees = [
    {
        id: 'EMP001',
        name: 'Alex Johnson',
        designation: 'Senior Software Engineer',
        department: 'Engineering',
        joinDate: '2018-05-15'
    },
    {
        id: 'EMP002',
        name: 'Sarah Williams',
        designation: 'Product Manager',
        department: 'Product',
        joinDate: '2019-02-20'
    },
    {
        id: 'EMP003',
        name: 'Michael Chen',
        designation: 'UX Designer',
        department: 'Design',
        joinDate: '2020-08-10'
    }
];

// Global function to handle search
window.handleSearch = function(searchId) {
    const resultsContainer = document.getElementById('results-container');
    const emptyState = document.getElementById('empty-state');
    const loadingState = document.getElementById('loading-state');
    const toast = document.getElementById('toast');

    // Show loading state
    emptyState.classList.add('hidden');
    loadingState.classList.remove('hidden');
    resultsContainer.classList.add('hidden');

    // Simulate API call delay
    setTimeout(() => {
        loadingState.classList.add('hidden');
        
        const employee = employees.find(emp => emp.id.toLowerCase() === searchId.toLowerCase());
        
        if (employee) {
            // Show results
            const resultTable = document.querySelector('custom-result-table');
            resultTable.data = employee;
            resultsContainer.classList.remove('hidden');
        } else {
            // Show error toast
            emptyState.classList.remove('hidden');
            document.getElementById('toast-message').textContent = `No record found with Unique ID: ${searchId}`;
toast.classList.remove('translate-y-20', 'opacity-0');
            
            // Hide toast after 3 seconds
            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 3000);
        }
    }, 1500);
};

// Initialize Feather Icons when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    feather.replace();
});
