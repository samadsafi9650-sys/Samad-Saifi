// Mobile Number Tracker - JavaScript Functionality
// This is a demo application for educational purposes only

class MobileTracker {
    constructor() {
        this.searchForm = document.getElementById('searchForm');
        this.phoneInput = document.getElementById('phoneNumber');
        this.countrySelect = document.getElementById('countryCode');
        this.searchBtn = document.getElementById('searchBtn');
        this.errorMessage = document.getElementById('errorMessage');
        this.resultsSection = document.getElementById('resultsSection');
        this.resultCard = document.getElementById('resultCard');
        this.historyContainer = document.getElementById('historyContainer');
        this.modal = document.getElementById('disclaimerModal');
        this.closeModal = document.getElementById('closeModal');
        this.acceptDisclaimer = document.getElementById('acceptDisclaimer');

        this.searchHistory = this.loadSearchHistory();
        
        this.init();
    }

    init() {
        // Show disclaimer modal on first visit
        if (!localStorage.getItem('disclaimerAccepted')) {
            this.showModal();
        }

        // Event listeners
        this.searchForm.addEventListener('submit', (e) => this.handleSearch(e));
        this.phoneInput.addEventListener('input', (e) => this.formatPhoneInput(e));
        this.closeModal.addEventListener('click', () => this.hideModal());
        this.acceptDisclaimer.addEventListener('click', () => this.acceptDisclaimerHandler());

        // Load search history
        this.displaySearchHistory();

        // Add some demo entries if no history exists
        if (this.searchHistory.length === 0) {
            this.addDemoHistory();
        }
    }

    showModal() {
        this.modal.style.display = 'block';
    }

    hideModal() {
        this.modal.style.display = 'none';
    }

    acceptDisclaimerHandler() {
        localStorage.setItem('disclaimerAccepted', 'true');
        this.hideModal();
    }

    formatPhoneInput(e) {
        let value = e.target.value.replace(/\D/g, '');
        e.target.value = value;
        
        // Clear error message when user starts typing
        this.hideError();
    }

    async handleSearch(e) {
        e.preventDefault();
        
        const countryCode = this.countrySelect.value;
        const phoneNumber = this.phoneInput.value.trim();

        // Validate input
        if (!this.validatePhoneNumber(phoneNumber)) {
            this.showError('Please enter a valid mobile number (10-15 digits)');
            return;
        }

        const fullNumber = countryCode + phoneNumber;
        
        // Show loading state
        this.setLoadingState(true);
        
        try {
            // Simulate API call delay
            await this.delay(2000);
            
            // Generate mock data
            const result = this.generateMockResult(fullNumber, countryCode);
            
            // Display results
            this.displayResults(result);
            
            // Add to history
            this.addToHistory(fullNumber);
            
        } catch (error) {
            this.showError('Failed to track number. Please try again.');
        } finally {
            this.setLoadingState(false);
        }
    }

    validatePhoneNumber(phone) {
        // Basic validation: should be 10-15 digits
        const phoneRegex = /^\d{7,15}$/;
        return phoneRegex.test(phone);
    }

    generateMockResult(fullNumber, countryCode) {
        const mockData = this.getMockData(countryCode);
        const isActive = Math.random() > 0.3; // 70% chance of being active
        
        return {
            number: fullNumber,
            country: mockData.country,
            region: mockData.regions[Math.floor(Math.random() * mockData.regions.length)],
            carrier: mockData.carriers[Math.floor(Math.random() * mockData.carriers.length)],
            networkType: ['4G LTE', '5G', '3G'][Math.floor(Math.random() * 3)],
            status: isActive ? 'Active' : 'Inactive',
            numberType: Math.random() > 0.2 ? 'Mobile' : 'Landline',
            timezone: mockData.timezone,
            coordinates: this.generateRandomCoordinates(mockData.bounds),
            lastSeen: this.generateRandomDate(),
            confidence: Math.floor(Math.random() * 30) + 70 // 70-99%
        };
    }

    getMockData(countryCode) {
        const mockDatabase = {
            '+1': {
                country: 'United States',
                regions: ['California', 'New York', 'Texas', 'Florida', 'Illinois'],
                carriers: ['Verizon', 'AT&T', 'T-Mobile', 'Sprint'],
                timezone: 'UTC-5 to UTC-8',
                bounds: { lat: [25, 49], lng: [-125, -66] }
            },
            '+44': {
                country: 'United Kingdom',
                regions: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow'],
                carriers: ['EE', 'Vodafone', 'O2', 'Three'],
                timezone: 'UTC+0',
                bounds: { lat: [49, 61], lng: [-8, 2] }
            },
            '+91': {
                country: 'India',
                regions: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'],
                carriers: ['Jio', 'Airtel', 'Vi', 'BSNL'],
                timezone: 'UTC+5:30',
                bounds: { lat: [6, 37], lng: [68, 97] }
            },
            '+33': {
                country: 'France',
                regions: ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice'],
                carriers: ['Orange', 'SFR', 'Bouygues', 'Free'],
                timezone: 'UTC+1',
                bounds: { lat: [41, 51], lng: [-5, 9] }
            },
            '+49': {
                country: 'Germany',
                regions: ['Berlin', 'Munich', 'Hamburg', 'Cologne', 'Frankfurt'],
                carriers: ['Deutsche Telekom', 'Vodafone', 'O2', 'E-Plus'],
                timezone: 'UTC+1',
                bounds: { lat: [47, 55], lng: [5, 15] }
            },
            '+86': {
                country: 'China',
                regions: ['Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen', 'Chengdu'],
                carriers: ['China Mobile', 'China Unicom', 'China Telecom'],
                timezone: 'UTC+8',
                bounds: { lat: [18, 54], lng: [73, 135] }
            },
            '+81': {
                country: 'Japan',
                regions: ['Tokyo', 'Osaka', 'Kyoto', 'Yokohama', 'Kobe'],
                carriers: ['NTT DoCoMo', 'KDDI', 'SoftBank'],
                timezone: 'UTC+9',
                bounds: { lat: [24, 46], lng: [123, 146] }
            },
            '+7': {
                country: 'Russia',
                regions: ['Moscow', 'St. Petersburg', 'Novosibirsk', 'Yekaterinburg'],
                carriers: ['MTS', 'MegaFon', 'Beeline', 'Tele2'],
                timezone: 'UTC+2 to UTC+12',
                bounds: { lat: [41, 82], lng: [19, 169] }
            },
            '+55': {
                country: 'Brazil',
                regions: ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador'],
                carriers: ['Vivo', 'Claro', 'TIM', 'Oi'],
                timezone: 'UTC-2 to UTC-5',
                bounds: { lat: [-34, 5], lng: [-74, -32] }
            },
            '+61': {
                country: 'Australia',
                regions: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide'],
                carriers: ['Telstra', 'Optus', 'Vodafone'],
                timezone: 'UTC+8 to UTC+11',
                bounds: { lat: [-44, -9], lng: [112, 154] }
            }
        };

        return mockDatabase[countryCode] || mockDatabase['+1'];
    }

    generateRandomCoordinates(bounds) {
        const lat = (Math.random() * (bounds.lat[1] - bounds.lat[0]) + bounds.lat[0]).toFixed(6);
        const lng = (Math.random() * (bounds.lng[1] - bounds.lng[0]) + bounds.lng[0]).toFixed(6);
        return { lat, lng };
    }

    generateRandomDate() {
        const now = new Date();
        const pastDate = new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000);
        return pastDate.toLocaleDateString() + ' ' + pastDate.toLocaleTimeString();
    }

    displayResults(result) {
        this.resultCard.innerHTML = `
            <div class="result-item">
                <div class="result-label">
                    📱 Phone Number
                </div>
                <div class="result-value">${result.number}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    🌍 Country
                </div>
                <div class="result-value">${result.country}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    📍 Region
                </div>
                <div class="result-value">${result.region}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    📡 Carrier
                </div>
                <div class="result-value">${result.carrier}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    📶 Network Type
                </div>
                <div class="result-value">${result.networkType}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    ⚡ Status
                </div>
                <div class="result-value">
                    <span class="status-badge ${result.status === 'Active' ? 'status-active' : 'status-inactive'}">
                        ${result.status}
                    </span>
                </div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    📞 Number Type
                </div>
                <div class="result-value">${result.numberType}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    🕐 Timezone
                </div>
                <div class="result-value">${result.timezone}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    🗺️ Coordinates (Approx.)
                </div>
                <div class="result-value">${result.coordinates.lat}, ${result.coordinates.lng}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    🕒 Last Seen
                </div>
                <div class="result-value">${result.lastSeen}</div>
            </div>
            <div class="result-item">
                <div class="result-label">
                    🎯 Confidence
                </div>
                <div class="result-value">${result.confidence}%</div>
            </div>
        `;

        this.resultsSection.style.display = 'block';
        this.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    addToHistory(number) {
        const historyItem = {
            number: number,
            timestamp: new Date().toISOString(),
            displayTime: new Date().toLocaleString()
        };

        // Add to beginning of array
        this.searchHistory.unshift(historyItem);

        // Keep only last 10 searches
        this.searchHistory = this.searchHistory.slice(0, 10);

        // Save to localStorage
        this.saveSearchHistory();

        // Update display
        this.displaySearchHistory();
    }

    displaySearchHistory() {
        if (this.searchHistory.length === 0) {
            this.historyContainer.innerHTML = '<p class="no-history">No recent searches found</p>';
            return;
        }

        this.historyContainer.innerHTML = this.searchHistory.map(item => `
            <div class="history-item">
                <div class="history-number">${item.number}</div>
                <div class="history-time">${item.displayTime}</div>
            </div>
        `).join('');
    }

    addDemoHistory() {
        const demoNumbers = [
            { number: '+1 555-0123', hours: 2 },
            { number: '+44 20 7123 4567', hours: 5 },
            { number: '+91 98765 43210', hours: 12 }
        ];

        demoNumbers.forEach(demo => {
            const timestamp = new Date(Date.now() - demo.hours * 60 * 60 * 1000);
            this.searchHistory.push({
                number: demo.number,
                timestamp: timestamp.toISOString(),
                displayTime: timestamp.toLocaleString()
            });
        });

        this.saveSearchHistory();
        this.displaySearchHistory();
    }

    loadSearchHistory() {
        try {
            const saved = localStorage.getItem('mobileTracker_history');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            return [];
        }
    }

    saveSearchHistory() {
        try {
            localStorage.setItem('mobileTracker_history', JSON.stringify(this.searchHistory));
        } catch (error) {
            console.warn('Could not save search history');
        }
    }

    setLoadingState(loading) {
        const btnText = this.searchBtn.querySelector('.btn-text');
        const btnLoader = this.searchBtn.querySelector('.btn-loader');

        if (loading) {
            btnText.style.display = 'none';
            btnLoader.style.display = 'block';
            this.searchBtn.disabled = true;
            this.hideError();
        } else {
            btnText.style.display = 'block';
            btnLoader.style.display = 'none';
            this.searchBtn.disabled = false;
        }
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.style.display = 'block';
        this.resultsSection.style.display = 'none';
    }

    hideError() {
        this.errorMessage.style.display = 'none';
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MobileTracker();
});

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    const modal = document.getElementById('disclaimerModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Add some additional utility functions
window.MobileTrackerUtils = {
    // Format phone number for display
    formatPhoneDisplay(number) {
        return number.replace(/(\+\d{1,3})(\d{3})(\d{3})(\d{4})/, '$1 ($2) $3-$4');
    },

    // Validate email (if needed for future features)
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Generate random ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Copy text to clipboard
    copyToClipboard(text) {
        if (navigator.clipboard) {
            return navigator.clipboard.writeText(text);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                document.body.removeChild(textArea);
                return Promise.resolve();
            } catch (err) {
                document.body.removeChild(textArea);
                return Promise.reject(err);
            }
        }
    }
};
