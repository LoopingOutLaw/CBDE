// Enhanced employee data with active status
let employees = [
    {
        id: 'CBDE001',
        name: 'Dr. Deepak K T',
        designation: 'Indian Institute of Information Technology Dharwad Dharwad Karnataka',
        department: 'Institute',
        mobile: '9900456936',
        journeyMode: 'Air',
        arrivalDate: '2026-02-15',
        arrivalTime: '12:45:00',
        departureDate: '2026-02-18',
        departureTime: '13:15:00',
        isActive: true
    },
    {
        id: 'CBDE002',
        name: 'Dr. Sunil Saumya',
        designation: 'Indian Institute of Information Technology Dharwad Dharwad Karnataka',
        department: 'Institute',
        mobile: '8863830309',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '12:45:00',
        departureDate: '2026-02-18',
        departureTime: '13:15:00',
        isActive: true
    },
    {
        id: 'CBDE003',
        name: 'Prof. Bharat Gupta',
        designation: 'National Institute of Technology Patna, Patna, Bihar',
        department: 'Institute',
        mobile: '7091406964',
        journeyMode: 'Air',
        arrivalDate: '2026-02-15',
        arrivalTime: '2.00 PM',
        departureDate: '',
        departureTime: '',
        isActive: false
    },
    {
        id: 'CBDE004',
        name: 'Dr. Bhabani S Das',
        designation: 'National Institute of Technology Patna, Patna, Bihar',
        department: 'Institute',
        mobile: '7978848747',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '2.00PM',
        departureDate: '',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE005',
        name: 'Dr. Ratna Kumar Kondareddy',
        designation: 'National Institute of Technology Calicut, Calicut, Kerala',
        department: 'Institute',
        mobile: '7561833833',
        journeyMode: 'Air',
        arrivalDate: '2026-02-14',
        arrivalTime: '6:00 p.m.',
        departureDate: '',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE006',
        name: 'Dr. Ashish Soren',
        designation: 'National Institute of Technology Calicut, Calicut, Kerala',
        department: 'Institute',
        mobile: '7738717713',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-14',
        arrivalTime: '18:00:00',
        departureDate: '',
        departureTime: '',
        isActive: false
    },
    {
        id: 'CBDE007',
        name: 'Dr. Ravi Kant',
        designation: 'Sardar Vallabhbhai National Institute of Technology, Surat, Gujarat',
        department: 'Institute',
        mobile: '9714827744',
        journeyMode: 'Air',
        arrivalDate: '2026-02-15',
        arrivalTime: '14:00:00',
        departureDate: '',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE008',
        name: 'Dr. Rajesh Choudhary',
        designation: 'Sardar Vallabhbhai National Institute of Technology, Surat, Gujarat',
        department: 'Institute',
        mobile: '9460102402',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '14:00:00',
        departureDate: '',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE009',
        name: 'Dr. Sreevalsa Kolathayar',
        designation: 'National Institute of Technology Karnataka Surathkal Meangaluru',
        department: 'Institute',
        mobile: '9471192250',
        journeyMode: 'Air',
        arrivalDate: '2026-02-15',
        arrivalTime: '12.45 pm',
        departureDate: '2026-02-18',
        departureTime: '13:15:00',
        isActive: true
    },
    {
        id: 'CBDE010',
        name: 'Dr. Narpat Ram Sangwa',
        designation: 'Indian Institute of Management Sirmaur, Dhaula Kuan, Himachal Pradesh',
        department: 'Institute',
        mobile: '9414408867',
        journeyMode: 'Air',
        arrivalDate: '2026-02-15',
        arrivalTime: '15:00:00',
        departureDate: '',
        departureTime: '',
        isActive: false
    },
    {
        id: 'CBDE011',
        name: 'Dr. Jithendran Kokkranikal',
        designation: 'Indian Institute of Management Sirmaur, Dhaula Kuan, Himachal Pradesh',
        department: 'Institute',
        mobile: '8091117703',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '15:00:00',
        departureDate: '',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE012',
        name: 'Prof. Krishna Pratap Singh (PI Nominee)',
        designation: 'Indian Institute of Information Technology, Allahabad, Prayagraj, Uttar Pradesh',
        department: 'Institute',
        mobile: '9918999926',
        journeyMode: 'Road',
        arrivalDate: '2026-02-15',
        arrivalTime: '15:00:00',
        departureDate: '',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE013',
        name: 'Dr. Navjot Singh (Co-PI Nominee)',
        designation: 'Indian Institute of Information Technology, Allahabad, Prayagraj, Uttar Pradesh',
        department: 'Institute',
        mobile: '9650506400',
        journeyMode: 'Road',
        arrivalDate: '2026-02-15',
        arrivalTime: '15:00:00',
        departureDate: '',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE014',
        name: 'Prof L Anjaneyulu',
        designation: 'NIT Warangal Telangana',
        department: 'Institute',
        mobile: '8332969355',
        journeyMode: 'Air',
        arrivalDate: '2026-02-15',
        arrivalTime: '19:00:00',
        departureDate: '',
        departureTime: '',
        isActive: false
    },
    {
        id: 'CBDE015',
        name: 'Prof P Muralidhar',
        designation: 'NIT Warangal Telangana',
        department: 'Institute',
        mobile: '9440936616',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '19:00:00',
        departureDate: '',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE016',
        name: 'Prof Monica Sharma',
        designation: 'MNIT Jaipur',
        department: 'Institute',
        mobile: '9549654368',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '17:00:00',
        departureDate: '2026-02-17',
        departureTime: '8.00 PM',
        isActive: true
    },
    {
        id: 'CBDE017',
        name: 'Dr Amit Mahesh Joshi',
        designation: 'MNIT Jaipur',
        department: 'Institute',
        mobile: '',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '17:00:00',
        departureDate: '2026-02-17',
        departureTime: '8.00 PM',
        isActive: true
    },
    {
        id: 'CBDE018',
        name: 'Dr Shankar Raman',
        designation: 'CEO - PAC (CBDE)',
        department: 'Institute',
        mobile: '984088296',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '19:30:00',
        departureDate: '2026-02-16',
        departureTime: '13:15:00',
        isActive: false
    },
    {
        id: 'CBDE019',
        name: 'Dr. Sudhir Varadarajan',
        designation: 'IIITDM Kanchipuram',
        department: 'Institute',
        mobile: '9003041822',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '',
        departureDate: '2026-02-18',
        departureTime: '',
        isActive: true
    },
    {
        id: 'CBDE020',
        name: 'Dr. Ram Subramanian (Mentor)',
        designation: 'National Institute of Technology Karnataka Surathkal Mangaluru (Mentors)',
        department: 'Institute',
        mobile: '9900599705',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '12:45:00',
        departureDate: '2026-02-18',
        departureTime: '13:15 PM',
        isActive: true
    },
    {
        id: 'CBDE021',
        name: 'Dr. Niranjana Mahabalappa (Mentor)',
        designation: 'National Institute of Technology Karnataka Surathkal Mangaluru (Mentors)',
        department: 'Institute',
        mobile: '',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '12:45:00',
        departureDate: '2026-02-18',
        departureTime: '13:15 PM',
        isActive: true
    },
    {
        id: 'CBDE022',
        name: 'Dr. Kailash Gupta',
        designation: 'Mentor CBDE IIITDM Jabalpur',
        department: 'Institute',
        mobile: '',
        journeyMode: 'AIR',
        arrivalDate: '2026-02-15',
        arrivalTime: '14:00:00',
        departureDate: '2026-02-18',
        departureTime: '15:00:00',
        isActive: true
    }
];

// Save to localStorage
function saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('employeesVersion', '2.0'); // Version tracking
}

// Load from localStorage
function loadEmployees() {
    const version = localStorage.getItem('employeesVersion');
    const stored = localStorage.getItem('employees');
    
    // Force reload if version doesn't match or if we don't have all 22 employees
    if (version !== '2.0' || !stored || JSON.parse(stored).length !== 22) {
        console.log('🔄 Updating employee data to latest version...');
        saveEmployees(); // Save the current data with all 22 employees
    } else {
        employees = JSON.parse(stored);
    }
}

// Initialize
loadEmployees();

// Global function to handle search
window.handleSearch = function(searchId) {
    const resultsContainer = document.getElementById('results-container');
    const emptyState = document.getElementById('empty-state');
    const loadingState = document.getElementById('loading-state');
    const toast = document.getElementById('toast');

    // Show loading state
    if (emptyState) emptyState.classList.add('hidden');
    if (loadingState) loadingState.classList.remove('hidden');
    if (resultsContainer) resultsContainer.classList.add('hidden');

    // Simulate API call delay
    setTimeout(() => {
        if (loadingState) loadingState.classList.add('hidden');
        
        const employee = employees.find(emp => emp.id.toLowerCase() === searchId.toLowerCase());
        
        if (employee) {
            // Show results
            const resultTable = document.querySelector('custom-result-table');
            if (resultTable) {
                resultTable.data = employee;
                resultsContainer.classList.remove('hidden');
            }
        } else {
            // Show error toast
            if (emptyState) emptyState.classList.remove('hidden');
            if (toast) {
                document.getElementById('toast-message').textContent = `No record found with ID: ${searchId}`;
                toast.classList.remove('translate-y-20', 'opacity-0');
                
                // Hide toast after 3 seconds
                setTimeout(() => {
                    toast.classList.add('translate-y-20', 'opacity-0');
                }, 3000);
            }
        }
    }, 1000);
};

// Export for admin panel
window.getEmployees = function() {
    return employees;
};

window.updateEmployee = function(id, updates) {
    const index = employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
        employees[index] = { ...employees[index], ...updates };
        saveEmployees();
        return true;
    }
    return false;
};

window.toggleEmployeeStatus = function(id) {
    const employee = employees.find(emp => emp.id === id);
    if (employee) {
        employee.isActive = !employee.isActive;
        saveEmployees();
        return employee.isActive;
    }
    return null;
};

// Initialize Feather Icons when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
});