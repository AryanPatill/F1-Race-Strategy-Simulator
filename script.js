// F1 Race Strategy Simulator - Enhanced JavaScript with Fixed Telemetry and Analytics

// Global Variables
let currentTab = 'setup';
let raceData = {
    selectedDriver: '',
    selectedTeam: '',
    selectedTrack: '',
    selectedStrategy: '',
    raceConditions: {
        weather: 'dry',
        trackTemp: 25,
        startingTire: 'medium',
        gridPosition: 1
    },
    simulation: {
        isRunning: false,
        isPaused: false,
        currentLap: 0,
        totalLaps: 0,
        currentPosition: 1,
        speed: 1,
        events: [],
        pitStops: [],
        competitorPitStops: []
    }
};

let charts = {};
let simulationInterval;
let telemetryData = {
    speed: [],
    brake: [],
    throttle: [],
    rpm: [],
    gForce: [],
    tireTemp: []
};

let lapTimeData = [];
let positionData = [];

// Enhanced F1 Data with nationality and team info
const drivers = [
    { name: 'Max Verstappen', team: 'Red Bull Racing', number: 1, skill: 98, nationality: 'netherlands' },
    { name: 'Yuki Tsunoda', team: 'Red Bull Racing', number: 22, skill: 85, nationality: 'japan' },
    { name: 'Lando Norris', team: 'McLaren', number: 4, skill: 94, nationality: 'uk' },
    { name: 'Oscar Piastri', team: 'McLaren', number: 81, skill: 89, nationality: 'australia' },
    { name: 'Charles Leclerc', team: 'Ferrari', number: 16, skill: 96, nationality: 'monaco' },
    { name: 'Lewis Hamilton', team: 'Ferrari', number: 44, skill: 97, nationality: 'uk' },
    { name: 'George Russell', team: 'Mercedes', number: 63, skill: 91, nationality: 'uk' },
    { name: 'Kimi Antonelli', team: 'Mercedes', number: 12, skill: 82, nationality: 'italy' },
    { name: 'Carlos Sainz', team: 'Williams', number: 55, skill: 90, nationality: 'spain' },
    { name: 'Alex Albon', team: 'Williams', number: 23, skill: 86, nationality: 'thailand' },
    { name: 'Fernando Alonso', team: 'Aston Martin', number: 14, skill: 95, nationality: 'spain' },
    { name: 'Lance Stroll', team: 'Aston Martin', number: 18, skill: 81, nationality: 'canada' },
    { name: 'Pierre Gasly', team: 'Alpine', number: 10, skill: 87, nationality: 'france' },
    { name: 'Franco Colapinto', team: 'Alpine', number: 43, skill: 83, nationality: 'argentina' },
    { name: 'Nico Hulkenberg', team: 'Kick Sauber', number: 27, skill: 88, nationality: 'germany' },
    { name: 'Gabriel Bortoleto', team: 'Kick Sauber', number: 5, skill: 79, nationality: 'brazil' },
    { name: 'Esteban Ocon', team: 'Haas F1 Team', number: 31, skill: 85, nationality: 'france' },
    { name: 'Oliver Bearman', team: 'Haas F1 Team', number: 87, skill: 80, nationality: 'uk' },
    { name: 'Liam Lawson', team: 'Racing Bulls', number: 30, skill: 84, nationality: 'new-zealand' },
    { name: 'Isack Hadjar', team: 'Racing Bulls', number: 6, skill: 78, nationality: 'france' }
];

const teams = [
    { name: 'McLaren', color: '#ff8000', drivers: ['Lando Norris', 'Oscar Piastri'], logoClass: 'team-mclaren' },
    { name: 'Mercedes', color: '#00d2be', drivers: ['George Russell', 'Kimi Antonelli'], logoClass: 'team-mercedes' },
    { name: 'Ferrari', color: '#dc143c', drivers: ['Charles Leclerc', 'Lewis Hamilton'], logoClass: 'team-ferrari' },
    { name: 'Red Bull Racing', color: '#0600ef', drivers: ['Max Verstappen', 'Yuki Tsunoda'], logoClass: 'team-redbull' },
    { name: 'Williams', color: '#005aff', drivers: ['Alex Albon', 'Carlos Sainz'], logoClass: 'team-williams' },
    { name: 'Racing Bulls', color: '#6692ff', drivers: ['Liam Lawson', 'Isack Hadjar'], logoClass: 'team-racingbulls' },
    { name: 'Aston Martin', color: '#006f62', drivers: ['Fernando Alonso', 'Lance Stroll'], logoClass: 'team-astonmartin' },
    { name: 'Kick Sauber', color: '#52e252', drivers: ['Nico Hulkenberg', 'Gabriel Bortoleto'], logoClass: 'team-sauber' },
    { name: 'Haas F1 Team', color: '#ffffff', drivers: ['Esteban Ocon', 'Oliver Bearman'], logoClass: 'team-haas' },
    { name: 'Alpine', color: '#0090ff', drivers: ['Pierre Gasly', 'Franco Colapinto'], logoClass: 'team-alpine' }
];

const tracks = [
    { name: 'Australian GP', circuit: 'Albert Park', location: 'Melbourne, Australia', length: 5.278, laps: 58, turns: 14, country: 'australia' },
    { name: 'Chinese GP', circuit: 'Shanghai International Circuit', location: 'Shanghai, China', length: 5.451, laps: 56, turns: 16, country: 'china' },
    { name: 'Japanese GP', circuit: 'Suzuka Circuit', location: 'Suzuka, Japan', length: 5.807, laps: 53, turns: 18, country: 'japan' },
    { name: 'Bahrain GP', circuit: 'Bahrain International Circuit', location: 'Sakhir, Bahrain', length: 5.412, laps: 57, turns: 15, country: 'bahrain' },
    { name: 'Saudi Arabian GP', circuit: 'Jeddah Street Circuit', location: 'Jeddah, Saudi Arabia', length: 6.174, laps: 50, turns: 27, country: 'saudi' },
    { name: 'Miami GP', circuit: 'Miami International Autodrome', location: 'Miami, USA', length: 5.412, laps: 57, turns: 19, country: 'usa' },
    { name: 'Emilia Romagna GP', circuit: 'Autodromo Enzo e Dino Ferrari', location: 'Imola, Italy', length: 4.909, laps: 63, turns: 19, country: 'italy' },
    { name: 'Monaco GP', circuit: 'Circuit de Monaco', location: 'Monte Carlo, Monaco', length: 3.337, laps: 78, turns: 19, country: 'monaco' },
    { name: 'Spanish GP', circuit: 'Circuit de Catalunya', location: 'Barcelona, Spain', length: 4.675, laps: 66, turns: 16, country: 'spain' },
    { name: 'Canadian GP', circuit: 'Circuit Gilles Villeneuve', location: 'Montreal, Canada', length: 4.361, laps: 70, turns: 14, country: 'canada' },
    { name: 'Austrian GP', circuit: 'Red Bull Ring', location: 'Spielberg, Austria', length: 4.318, laps: 71, turns: 10, country: 'austria' },
    { name: 'British GP', circuit: 'Silverstone Circuit', location: 'Silverstone, United Kingdom', length: 5.891, laps: 52, turns: 18, country: 'uk' },
    { name: 'Belgian GP', circuit: 'Circuit de Spa-Francorchamps', location: 'Spa, Belgium', length: 7.004, laps: 44, turns: 19, country: 'belgium' },
    { name: 'Hungarian GP', circuit: 'Hungaroring', location: 'Budapest, Hungary', length: 4.381, laps: 70, turns: 14, country: 'hungary' },
    { name: 'Dutch GP', circuit: 'Circuit Zandvoort', location: 'Zandvoort, Netherlands', length: 4.259, laps: 72, turns: 14, country: 'netherlands' },
    { name: 'Italian GP', circuit: 'Autodromo Nazionale Monza', location: 'Monza, Italy', length: 5.793, laps: 53, turns: 11, country: 'italy' },
    { name: 'Azerbaijan GP', circuit: 'Baku City Circuit', location: 'Baku, Azerbaijan', length: 6.003, laps: 51, turns: 20, country: 'azerbaijan' },
    { name: 'Singapore GP', circuit: 'Marina Bay Street Circuit', location: 'Singapore', length: 5.063, laps: 61, turns: 23, country: 'singapore' },
    { name: 'United States GP', circuit: 'Circuit of the Americas', location: 'Austin, USA', length: 5.513, laps: 56, turns: 20, country: 'usa' },
    { name: 'Mexico City GP', circuit: 'Autodromo Hermanos Rodriguez', location: 'Mexico City, Mexico', length: 4.304, laps: 71, turns: 17, country: 'mexico' },
    { name: 'São Paulo GP', circuit: 'Autodromo Jose Carlos Pace', location: 'São Paulo, Brazil', length: 4.309, laps: 71, turns: 15, country: 'brazil' },
    { name: 'Las Vegas GP', circuit: 'Las Vegas Street Circuit', location: 'Las Vegas, USA', length: 6.201, laps: 50, turns: 17, country: 'usa' },
    { name: 'Qatar GP', circuit: 'Losail International Circuit', location: 'Lusail, Qatar', length: 5.380, laps: 57, turns: 16, country: 'qatar' },
    { name: 'Abu Dhabi GP', circuit: 'Yas Marina Circuit', location: 'Abu Dhabi, UAE', length: 5.281, laps: 58, turns: 16, country: 'uae' }
];

const strategies = [
    {
        name: 'Aggressive Attack',
        description: 'High-risk, high-reward strategy with early pit stops and soft compounds',
        pitStops: [12, 28],
        tireSequence: ['soft', 'soft', 'medium'],
        riskLevel: 'Very High',
        successRate: 0.65,
        icon: '⚡'
    },
    {
        name: 'Points Protector',
        description: 'Safe strategy focused on securing championship points',
        pitStops: [18, 35],
        tireSequence: ['medium', 'hard', 'hard'],
        riskLevel: 'Low',
        successRate: 0.85,
        icon: '🛡️'
    },
    {
        name: 'All-Rounder',
        description: 'Versatile strategy adapting to race conditions',
        pitStops: [15, 32],
        tireSequence: ['medium', 'medium', 'hard'],
        riskLevel: 'Medium',
        successRate: 0.75,
        icon: '⚖️'
    },
    {
        name: 'Undercut Master',
        description: 'Early pit stop to gain track position through strategy',
        pitStops: [10, 26],
        tireSequence: ['soft', 'medium', 'hard'],
        riskLevel: 'High',
        successRate: 0.70,
        icon: '🏃'
    },
    {
        name: 'Overcut Expert',
        description: 'Extended first stint to gain advantage through tire offset',
        pitStops: [22, 40],
        tireSequence: ['hard', 'soft', 'medium'],
        riskLevel: 'Medium',
        successRate: 0.72,
        icon: '🐌'
    },
    {
        name: 'Two-Stop Perfect',
        description: 'Mathematically optimized two-stop strategy',
        pitStops: [16, 34],
        tireSequence: ['soft', 'medium', 'hard'],
        riskLevel: 'Medium',
        successRate: 0.80,
        icon: '🎯'
    },
    {
        name: 'One-Stop Gambler',
        description: 'High-risk one-stop strategy for maximum track position',
        pitStops: [20],
        tireSequence: ['medium', 'hard'],
        riskLevel: 'Very High',
        successRate: 0.60,
        icon: '🎰'
    },
    {
        name: 'Safety Car Hunter',
        description: 'Strategy optimized for safety car windows',
        pitStops: [8, 25, 42],
        tireSequence: ['soft', 'medium', 'medium', 'soft'],
        riskLevel: 'High',
        successRate: 0.85,
        icon: '🚗'
    },
    {
        name: 'Weather Warrior',
        description: 'Dynamic strategy for changing weather conditions',
        pitStops: [14, 28, 45],
        tireSequence: ['intermediate', 'soft', 'medium', 'hard'],
        riskLevel: 'Medium',
        successRate: 0.78,
        icon: '🌧️'
    },
    {
        name: 'Championship Focus',
        description: 'Strategy optimized for championship points maximization',
        pitStops: [17, 33],
        tireSequence: ['medium', 'medium', 'hard'],
        riskLevel: 'Low',
        successRate: 0.88,
        icon: '🏆'
    }
];

// Tire compound data with colors and characteristics
const tireCompounds = {
    soft: { color: '#ff0000', emoji: '🔴', name: 'Soft' },
    medium: { color: '#ffff00', emoji: '🟡', name: 'Medium' },
    hard: { color: '#ffffff', emoji: '⚪', name: 'Hard' },
    intermediate: { color: '#00ff00', emoji: '🟢', name: 'Intermediate' },
    wet: { color: '#0066ff', emoji: '🔵', name: 'Wet' }
};

// Weather conditions with icons
const weatherConditions = {
    dry: { icon: '☀️', name: 'Dry' },
    light_rain: { icon: '🌦️', name: 'Light Rain' },
    heavy_rain: { icon: '🌧️', name: 'Heavy Rain' },
    mixed: { icon: '⛅', name: 'Mixed Conditions' }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    populateDropdowns();
    initializeCharts();
});

function initializeApp() {
    showTab('setup');
    updateSliderValues();
    initializeTelemetryData();
}

function initializeTelemetryData() {
    // Initialize empty arrays for telemetry data
    telemetryData = {
        speed: [],
        brake: [],
        throttle: [],
        rpm: [],
        gForce: [],
        tireTemp: []
    };
    lapTimeData = [];
    positionData = [];
}

function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            showTab(tabId);
        });
    });

    // Form controls
    document.getElementById('trackSelect').addEventListener('change', updateTrackInfo);
    document.getElementById('trackTemp').addEventListener('input', updateSliderValues);
    document.getElementById('gridPosition').addEventListener('input', updateSliderValues);
    document.getElementById('simSpeed').addEventListener('input', updateSliderValues);

    // Simulation controls
    document.getElementById('startSimulation').addEventListener('click', startSimulation);
    document.getElementById('pauseBtn').addEventListener('click', pauseSimulation);
    document.getElementById('resumeBtn').addEventListener('click', resumeSimulation);
    document.getElementById('speedUpBtn').addEventListener('click', speedUpSimulation);
    document.getElementById('resetBtn').addEventListener('click', resetSimulation);

    // Strategy selection
    document.addEventListener('click', function(e) {
        if (e.target.closest('.strategy-card')) {
            selectStrategy(e.target.closest('.strategy-card'));
        }
    });
}

function showTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabId).classList.add('active');
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    
    currentTab = tabId;
    
    // Initialize charts if switching to telemetry or analytics
    if (tabId === 'telemetry') {
        setTimeout(() => {
            initializeTelemetryCharts();
        }, 100);
    } else if (tabId === 'analytics') {
        setTimeout(() => {
            initializeAnalyticsCharts();
        }, 100);
    } else if (tabId === 'about') {
        // About tab doesn't need chart initialization
    }
}

function populateDropdowns() {
    populateDrivers();
    populateTeams();
    populateTracks();
    populateStrategies();
}

function populateDrivers() {
    const driverSelect = document.getElementById('driverSelect');
    drivers.forEach(driver => {
        const option = document.createElement('option');
        option.value = driver.name;
        option.textContent = `${driver.name} (#${driver.number}) - ${driver.team}`;
        option.setAttribute('data-nationality', driver.nationality);
        option.setAttribute('data-team', driver.team.toLowerCase().replace(/\s+/g, ''));
        driverSelect.appendChild(option);
    });
}

function populateTeams() {
    const teamSelect = document.getElementById('teamSelect');
    teams.forEach(team => {
        const option = document.createElement('option');
        option.value = team.name;
        option.textContent = team.name;
        option.setAttribute('data-logo', team.logoClass);
        teamSelect.appendChild(option);
    });
}

function populateTracks() {
    const trackSelect = document.getElementById('trackSelect');
    tracks.forEach(track => {
        const option = document.createElement('option');
        option.value = track.name;
        option.textContent = `${track.name} - ${track.circuit}`;
        option.setAttribute('data-country', track.country);
        trackSelect.appendChild(option);
    });
}

function populateStrategies() {
    const strategyGrid = document.getElementById('strategyGrid');
    strategyGrid.innerHTML = '';

    strategies.forEach((strategy, index) => {
        const strategyCard = document.createElement('div');
        strategyCard.className = 'strategy-card';
        strategyCard.dataset.strategyIndex = index;
        
        // Create tire sequence display
        const tireSequenceHTML = strategy.tireSequence.map(tire => {
            const compound = tireCompounds[tire];
            return `<span class="tire-indicator" style="background: ${compound.color};" title="${compound.name}"></span>`;
        }).join('');
        
        strategyCard.innerHTML = `
            <div class="strategy-icon">${strategy.icon}</div>
            <div class="strategy-name">${strategy.name}</div>
            <div class="strategy-description">${strategy.description}</div>
            <div class="tire-sequence">
                <span class="tire-label">Tires:</span>
                ${tireSequenceHTML}
            </div>
            <div class="strategy-stats">
                <div>Risk: ${strategy.riskLevel}</div>
                <div>Success: ${Math.round(strategy.successRate * 100)}%</div>
            </div>
        `;
        
        strategyGrid.appendChild(strategyCard);
    });
}

function selectStrategy(card) {
    document.querySelectorAll('.strategy-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    
    const strategyIndex = parseInt(card.dataset.strategyIndex);
    raceData.selectedStrategy = strategies[strategyIndex];
}

function updateTrackInfo() {
    const trackSelect = document.getElementById('trackSelect');
    const selectedTrackName = trackSelect.value;
    const track = tracks.find(t => t.name === selectedTrackName);
    
    if (track) {
        document.getElementById('trackLength').textContent = `${track.length} km`;
        document.getElementById('trackLaps').textContent = track.laps;
        document.getElementById('trackTurns').textContent = track.turns;
        
        raceData.selectedTrack = track;
    }
}

function updateSliderValues() {
    const trackTemp = document.getElementById('trackTemp');
    const gridPosition = document.getElementById('gridPosition');
    const simSpeed = document.getElementById('simSpeed');
    
    document.getElementById('trackTempValue').textContent = `${trackTemp.value}°C`;
    document.getElementById('gridPositionValue').textContent = gridPosition.value;
    if (simSpeed) {
        document.getElementById('speedValue').textContent = `${simSpeed.value}x`;
    }
}

function startSimulation() {
    if (!validateSimulationInputs()) {
        alert('Please complete all setup fields before starting simulation.');
        return;
    }
    
    showLoadingScreen();
    initializeSimulationData();
    
    setTimeout(() => {
        hideLoadingScreen();
        showTab('simulation');
        startRaceSimulation();
    }, 2000);
}

function validateSimulationInputs() {
    const driver = document.getElementById('driverSelect').value;
    const team = document.getElementById('teamSelect').value;
    const track = document.getElementById('trackSelect').value;
    const strategy = document.querySelector('.strategy-card.selected');
    
    return driver && team && track && strategy;
}

function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingText = document.getElementById('loadingText');
    
    loadingScreen.classList.add('active');
    
    const loadingMessages = [
        'Initializing race systems...',
        'Loading track data and conditions...',
        'Warming up engines and checking tire pressures...',
        'Analyzing weather patterns and track conditions...',
        'Preparing pit crew and strategy calculations...',
        'Synchronizing telemetry systems...',
        'Finalizing grid positions and race setup...',
        'Ready for race start! 🏁'
    ];
    
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
        if (messageIndex < loadingMessages.length) {
            loadingText.textContent = loadingMessages[messageIndex];
            messageIndex++;
        } else {
            clearInterval(messageInterval);
        }
    }, 250);
}

function hideLoadingScreen() {
    document.getElementById('loadingScreen').classList.remove('active');
}

function initializeSimulationData() {
    const driver = document.getElementById('driverSelect').value;
    const team = document.getElementById('teamSelect').value;
    const track = tracks.find(t => t.name === document.getElementById('trackSelect').value);
    
    raceData.selectedDriver = driver;
    raceData.selectedTeam = team;
    raceData.selectedTrack = track;
    raceData.simulation = {
        isRunning: false,
        isPaused: false,
        currentLap: 0,
        totalLaps: track.laps,
        currentPosition: parseInt(document.getElementById('gridPosition').value),
        speed: 1,
        events: [],
        tireAge: 0,
        currentTire: document.getElementById('startingTire').value,
        pitStops: [],
        competitorPitStops: []
    };

    // Initialize data arrays
    initializeTelemetryData();
    lapTimeData = [];
    positionData = [];
}

function startRaceSimulation() {
    raceData.simulation.isRunning = true;
    updateLiveStandings();
    
    simulationInterval = setInterval(() => {
        if (!raceData.simulation.isPaused) {
            updateSimulation();
        }
    }, 1000 / raceData.simulation.speed);
}

function updateSimulation() {
    if (raceData.simulation.currentLap >= raceData.simulation.totalLaps) {
        finishRace();
        return;
    }
    
    raceData.simulation.currentLap++;
    raceData.simulation.tireAge++;
    
    // Generate and store telemetry data
    generateAndStoreTelemetryData();
    
    // Generate lap time and position data
    const currentLapTime = 78.5 + Math.random() * 3;
    lapTimeData.push(currentLapTime);
    positionData.push(raceData.simulation.currentPosition + (Math.random() - 0.5) * 2);
    
    // Update progress
    const progress = (raceData.simulation.currentLap / raceData.simulation.totalLaps) * 100;
    document.getElementById('raceProgress').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `Lap ${raceData.simulation.currentLap} / ${raceData.simulation.totalLaps}`;
    
    // Update live stats
    document.getElementById('currentLapSim').textContent = raceData.simulation.currentLap;
    document.getElementById('positionSim').textContent = `P${raceData.simulation.currentPosition}`;
    document.getElementById('tireAgeSim').textContent = raceData.simulation.tireAge;
    
    // Update gap ahead
    const gapAhead = (Math.random() * 3 + 0.5).toFixed(3);
    document.getElementById('gapAheadSim').textContent = `+${gapAhead}s`;
    
    // Update header stats
    document.getElementById('currentLap').textContent = raceData.simulation.currentLap;
    document.getElementById('currentPosition').textContent = `P${raceData.simulation.currentPosition}`;
    document.getElementById('currentSpeed').textContent = Math.floor(Math.random() * 50 + 280);
    
    // Generate random events and pit stops
    generateRaceEvents();
    generateCompetitorPitStops();
    
    // Update telemetry charts if visible
    if (currentTab === 'telemetry') {
        updateTelemetryCharts();
    }
    
    // Update standings
    updateLiveStandings();
}

function generateAndStoreTelemetryData() {
    // Generate realistic telemetry data for current lap
    const newTelemetry = {
        speed: Math.floor(Math.random() * 100 + 250),
        brake: Math.floor(Math.random() * 100),
        throttle: Math.floor(Math.random() * 100),
        rpm: Math.floor(Math.random() * 5000 + 8000),
        gForce: (Math.random() * 8 - 4).toFixed(2),
        tireTemp: Math.floor(Math.random() * 30 + 85)
    };
    
    // Store data (keep last 20 data points)
    Object.keys(newTelemetry).forEach(key => {
        telemetryData[key].push(newTelemetry[key]);
        if (telemetryData[key].length > 20) {
            telemetryData[key].shift();
        }
    });
}

function generateCompetitorPitStops() {
    // Generate competitor pit stops randomly
    if (Math.random() < 0.03) { // 3% chance per lap
        const competitors = ['Max Verstappen', 'Lewis Hamilton', 'Charles Leclerc', 'Lando Norris'];
        const randomDriver = competitors[Math.floor(Math.random() * competitors.length)];
        const pitTime = (2.5 + Math.random() * 1.5).toFixed(1);
        
        const pitStop = {
            lap: raceData.simulation.currentLap,
            driver: randomDriver,
            duration: pitTime
        };
        
        raceData.simulation.competitorPitStops.push(pitStop);
        
        addRaceEvent(raceData.simulation.currentLap, `🔧 ${randomDriver} pitted - ${pitTime}s stop`);
    }
}

function generateRaceEvents() {
    // Random chance for events
    if (Math.random() < 0.05) { // 5% chance per lap
        const events = [
            '🟢 DRS enabled on main straight',
            '🟡 Virtual Safety Car deployed',
            '🌧️ Weather conditions changing',
            '⚡ Pit window opening for tire change',
            '🚗 Traffic ahead affecting lap times',
            '🚨 Safety Car deployed - great pit opportunity!'
        ];
        
        const event = events[Math.floor(Math.random() * events.length)];
        addRaceEvent(raceData.simulation.currentLap, event);
    }
    
    // Check for user pit stops
    if (raceData.selectedStrategy && raceData.selectedStrategy.pitStops) {
        raceData.selectedStrategy.pitStops.forEach(pitLap => {
            if (raceData.simulation.currentLap === pitLap) {
                const pitTime = (2.3 + Math.random() * 1.2).toFixed(1);
                const tireEmoji = tireCompounds[raceData.simulation.currentTire]?.emoji || '⚪';
                
                const pitStop = {
                    lap: pitLap,
                    driver: raceData.selectedDriver,
                    duration: pitTime,
                    isUser: true
                };
                
                raceData.simulation.pitStops.push(pitStop);
                addRaceEvent(pitLap, `🏁 YOUR PIT STOP - ${pitTime}s - fresh ${tireEmoji} tires!`);
                raceData.simulation.tireAge = 0;
            }
        });
    }
}

function addRaceEvent(lap, description) {
    const eventsContainer = document.getElementById('raceEvents');
    const eventElement = document.createElement('div');
    eventElement.className = 'event-item';
    
    // Highlight user pit stops
    if (description.includes('YOUR PIT STOP')) {
        eventElement.classList.add('user-pit-stop');
    }
    
    eventElement.innerHTML = `
        <div class="event-lap">Lap ${lap}</div>
        <div class="event-description">${description}</div>
    `;
    
    eventsContainer.insertBefore(eventElement, eventsContainer.firstChild);
    
    // Keep only last 15 events
    while (eventsContainer.children.length > 15) {
        eventsContainer.removeChild(eventsContainer.lastChild);
    }
}

function updateLiveStandings() {
    const standingsContainer = document.getElementById('liveStandings');
    standingsContainer.innerHTML = '';
    
    // Generate mock standings data with driver info
    const mockStandings = drivers.slice(0, 10).map((driver, index) => ({
        position: index + 1,
        driver: driver.name,
        team: driver.team,
        nationality: driver.nationality,
        gap: index === 0 ? 'Leader' : `+${(Math.random() * 30 + index * 2).toFixed(3)}`
    }));
    
    // Highlight user's position
    const userDriverIndex = mockStandings.findIndex(s => s.driver === raceData.selectedDriver);
    if (userDriverIndex !== -1) {
        raceData.simulation.currentPosition = mockStandings[userDriverIndex].position;
    }
    
    mockStandings.forEach(standing => {
        const standingElement = document.createElement('div');
        standingElement.className = 'standings-item';
        if (standing.driver === raceData.selectedDriver) {
            standingElement.style.borderLeftColor = '#dc143c';
            standingElement.style.backgroundColor = 'rgba(220, 20, 60, 0.1)';
        }
        
        standingElement.innerHTML = `
            <span class="driver-position">P${standing.position}</span>
            <div class="driver-info">
                <div class="flag-icon flag-${standing.nationality}"></div>
                <span class="driver-name">${standing.driver}</span>
            </div>
            <span class="driver-gap">${standing.gap}</span>
        `;
        
        standingsContainer.appendChild(standingElement);
    });
}

// Simulation control functions
function pauseSimulation() {
    raceData.simulation.isPaused = true;
}

function resumeSimulation() {
    raceData.simulation.isPaused = false;
}

function speedUpSimulation() {
    raceData.simulation.speed = Math.min(raceData.simulation.speed + 1, 10);
    document.getElementById('speedValue').textContent = `${raceData.simulation.speed}x`;
    
    if (simulationInterval) {
        clearInterval(simulationInterval);
        simulationInterval = setInterval(() => {
            if (!raceData.simulation.isPaused) {
                updateSimulation();
            }
        }, 1000 / raceData.simulation.speed);
    }
}

function resetSimulation() {
    if (simulationInterval) {
        clearInterval(simulationInterval);
    }
    
    raceData.simulation = {
        isRunning: false,
        isPaused: false,
        currentLap: 0,
        totalLaps: raceData.selectedTrack ? raceData.selectedTrack.laps : 0,
        currentPosition: parseInt(document.getElementById('gridPosition').value),
        speed: 1,
        events: [],
        tireAge: 0,
        pitStops: [],
        competitorPitStops: []
    };
    
    document.getElementById('raceProgress').style.width = '0%';
    document.getElementById('progressText').textContent = 'Race Not Started';
    document.getElementById('raceEvents').innerHTML = '';
    
    // Reset data arrays
    initializeTelemetryData();
    
    showTab('setup');
}

function finishRace() {
    if (simulationInterval) {
        clearInterval(simulationInterval);
    }
    
    raceData.simulation.isRunning = false;
    generateRaceResults();
    
    setTimeout(() => {
        showTab('results');
    }, 1000);
}

function generateRaceResults() {
    const finalResults = drivers.map((driver, index) => ({
        position: index + 1,
        driver: driver.name,
        team: driver.team,
        nationality: driver.nationality,
        time: index === 0 ? '1:32:18.945' : `+${(Math.random() * 60 + index * 3).toFixed(3)}`,
        laps: raceData.simulation.totalLaps,
        points: getPointsForPosition(index + 1)
    }));
    
    const userResult = finalResults.find(r => r.driver === raceData.selectedDriver);
    if (userResult) {
        raceData.simulation.finalPosition = userResult.position;
    }
    
    displayRaceResults(finalResults);
}

function getPointsForPosition(position) {
    const pointsSystem = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
    return position <= 10 ? pointsSystem[position - 1] : 0;
}

function displayRaceResults(results) {
    const classificationTable = document.getElementById('classificationTable');
    classificationTable.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Pos</th>
                    <th>Driver</th>
                    <th>Team</th>
                    <th>Time/Gap</th>
                    <th>Laps</th>
                    <th>Points</th>
                </tr>
            </thead>
            <tbody>
                ${results.slice(0, 20).map(result => `
                    <tr class="position-${result.position} ${result.driver === raceData.selectedDriver ? 'user-result' : ''}">
                        <td>${result.position}</td>
                        <td>
                            <div class="driver-result">
                                <div class="flag-icon flag-${result.nationality}"></div>
                                ${result.driver}
                            </div>
                        </td>
                        <td>${result.team}</td>
                        <td>${result.time}</td>
                        <td>${result.laps}</td>
                        <td>${result.points}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    displayPerformanceAnalysis();
    displayPitStopAnalysis();
}

function displayPitStopAnalysis() {
    const pitStopAnalysis = document.getElementById('pitStopAnalysis');
    if (!pitStopAnalysis) return;
    
    let pitStopHtml = '<h3>🔧 Pit Stop Analysis</h3>';
    
    // User pit stops
    if (raceData.simulation.pitStops.length > 0) {
        pitStopHtml += '<h4>Your Pit Stops:</h4>';
        raceData.simulation.pitStops.forEach(stop => {
            pitStopHtml += `<div class="pit-stop-item user-pit">
                <span class="pit-lap">Lap ${stop.lap}</span>
                <span class="pit-duration">${stop.duration}s</span>
                <span class="pit-driver">${stop.driver}</span>
            </div>`;
        });
    }
    
    // Competitor pit stops
    if (raceData.simulation.competitorPitStops.length > 0) {
        pitStopHtml += '<h4>Competitor Pit Stops:</h4>';
        raceData.simulation.competitorPitStops.forEach(stop => {
            pitStopHtml += `<div class="pit-stop-item competitor-pit">
                <span class="pit-lap">Lap ${stop.lap}</span>
                <span class="pit-duration">${stop.duration}s</span>
                <span class="pit-driver">${stop.driver}</span>
            </div>`;
        });
    }
    
    pitStopAnalysis.innerHTML = pitStopHtml;
}

function displayPerformanceAnalysis() {
    const userPerformance = document.getElementById('userPerformance');
    const optimalStrategy = document.getElementById('optimalStrategy');
    const raceSummary = document.getElementById('raceSummary');
    
    const startingPosition = parseInt(document.getElementById('gridPosition').value);
    const finalPosition = raceData.simulation.finalPosition || startingPosition;
    const positionsGained = startingPosition - finalPosition;
    
    userPerformance.innerHTML = `
        <div class="performance-stat">
            <span class="stat-label">Starting Position:</span>
            <span class="stat-value">P${startingPosition}</span>
        </div>
        <div class="performance-stat">
            <span class="stat-label">Final Position:</span>
            <span class="stat-value">P${finalPosition}</span>
        </div>
        <div class="performance-stat">
            <span class="stat-label">Positions ${positionsGained >= 0 ? 'Gained' : 'Lost'}:</span>
            <span class="stat-value">${Math.abs(positionsGained)}</span>
        </div>
        <div class="performance-stat">
            <span class="stat-label">Strategy Rating:</span>
            <span class="stat-value">${getStrategyRating(positionsGained)}</span>
        </div>
        <div class="performance-stat">
            <span class="stat-label">Pit Stops:</span>
            <span class="stat-value">${raceData.simulation.pitStops.length}</span>
        </div>
    `;
    
    optimalStrategy.innerHTML = `
        <p>Based on race analysis, the optimal strategy would have been:</p>
        <ul>
            <li><strong>Two-stop strategy:</strong> 🟡 Medium → 🔴 Soft → ⚪ Hard</li>
            <li><strong>Pit windows:</strong> Lap 16 and Lap 34</li>
            <li><strong>Expected result:</strong> P${Math.max(1, finalPosition - 2)}</li>
            <li><strong>Potential time gain:</strong> ${(Math.random() * 15 + 5).toFixed(3)} seconds</li>
        </ul>
    `;
    
    raceSummary.innerHTML = `
        <div class="summary-item">
            <h4>🏆 Race Winner</h4>
            <p>Max Verstappen (Red Bull Racing)</p>
        </div>
        <div class="summary-item">
            <h4>⚡ Fastest Lap</h4>
            <p>Charles Leclerc - 1:18.234</p>
        </div>
        <div class="summary-item">
            <h4>⏱️ Total Race Time</h4>
            <p>1:32:18.945</p>
        </div>
        <div class="summary-item">
            <h4>🚨 Safety Cars</h4>
            <p>1 deployment</p>
        </div>
        <div class="summary-item">
            <h4>🔧 Total Pit Stops</h4>
            <p>${raceData.simulation.pitStops.length + raceData.simulation.competitorPitStops.length}</p>
        </div>
    `;
}

function getStrategyRating(positionsGained) {
    if (positionsGained >= 3) return '🌟 Excellent';
    if (positionsGained >= 1) return '👍 Good';
    if (positionsGained >= -1) return '👌 Average';
    return '⚠️ Needs Improvement';
}

// Chart Initialization Functions
function initializeCharts() {
    Chart.defaults.backgroundColor = 'rgba(220, 20, 60, 0.1)';
    Chart.defaults.borderColor = '#dc143c';
    Chart.defaults.color = '#ffffff';
}

function initializeTelemetryCharts() {
    destroyExistingCharts();
    
    const speedCtx = document.getElementById('speedChart');
    if (speedCtx) {
        const labels = Array.from({length: Math.max(1, telemetryData.speed.length)}, (_, i) => `${i + 1}`);
        charts.speed = new Chart(speedCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Speed (km/h)',
                    data: telemetryData.speed.length > 0 ? telemetryData.speed : [0],
                    borderColor: '#dc143c',
                    backgroundColor: 'rgba(220, 20, 60, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 0
                },
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 350,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
    
    // Initialize other telemetry charts
    initializeRemainingTelemetryCharts();
}

function initializeRemainingTelemetryCharts() {
    // Brake Pressure Chart
    const brakeCtx = document.getElementById('brakeChart');
    if (brakeCtx) {
        const labels = Array.from({length: Math.max(1, telemetryData.brake.length)}, (_, i) => `${i + 1}`);
        charts.brake = new Chart(brakeCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Brake Pressure (%)',
                    data: telemetryData.brake.length > 0 ? telemetryData.brake : [0],
                    borderColor: '#ff1744',
                    backgroundColor: 'rgba(255, 23, 68, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 0 },
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
    
    // Tire Temperature Chart
    const tireCtx = document.getElementById('tireChart');
    if (tireCtx) {
        charts.tire = new Chart(tireCtx, {
            type: 'bar',
            data: {
                labels: ['Front Left', 'Front Right', 'Rear Left', 'Rear Right'],
                datasets: [{
                    label: 'Temperature (°C)',
                    data: [95, 98, 92, 96],
                    backgroundColor: ['rgba(255, 140, 0, 0.8)', 'rgba(255, 140, 0, 0.8)', 'rgba(255, 140, 0, 0.8)', 'rgba(255, 140, 0, 0.8)'],
                    borderColor: '#ff8c00',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 0 },
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 120,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
    
    // Throttle Position Chart
    const throttleCtx = document.getElementById('throttleChart');
    if (throttleCtx) {
        const labels = Array.from({length: Math.max(1, telemetryData.throttle.length)}, (_, i) => `${i + 1}`);
        charts.throttle = new Chart(throttleCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Throttle Position (%)',
                    data: telemetryData.throttle.length > 0 ? telemetryData.throttle : [0],
                    borderColor: '#00ff80',
                    backgroundColor: 'rgba(0, 255, 128, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 0 },
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
    
    // Engine RPM Chart
    const rpmCtx = document.getElementById('rpmChart');
    if (rpmCtx) {
        const labels = Array.from({length: Math.max(1, telemetryData.rpm.length)}, (_, i) => `${i + 1}`);
        charts.rpm = new Chart(rpmCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Engine RPM',
                    data: telemetryData.rpm.length > 0 ? telemetryData.rpm : [0],
                    borderColor: '#0080ff',
                    backgroundColor: 'rgba(0, 128, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 0 },
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 15000,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
    
    // G-Force Chart
    const gForceCtx = document.getElementById('gForceChart');
    if (gForceCtx) {
        const labels = Array.from({length: Math.max(1, telemetryData.gForce.length)}, (_, i) => `${i + 1}`);
        charts.gForce = new Chart(gForceCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Lateral G-Force',
                    data: telemetryData.gForce.length > 0 ? telemetryData.gForce : [0],
                    borderColor: '#ffff00',
                    backgroundColor: 'rgba(255, 255, 0, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 0 },
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: -4,
                        max: 4,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
}

function initializeAnalyticsCharts() {
    destroyExistingAnalyticsCharts();
    
    // Lap Time Analysis Chart
    const lapTimeCtx = document.getElementById('lapTimeChart');
    if (lapTimeCtx) {
        const laps = Math.max(lapTimeData.length, 5);
        const labels = Array.from({length: laps}, (_, i) => `Lap ${i + 1}`);
        const userTimes = lapTimeData.length > 0 ? lapTimeData : generateLapTimeData();
        const fieldAverage = userTimes.map(time => time + Math.random() * 2 - 1);
        
        charts.lapTime = new Chart(lapTimeCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Your Lap Times',
                    data: userTimes,
                    borderColor: '#dc143c',
                    backgroundColor: 'rgba(220, 20, 60, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                }, {
                    label: 'Field Average',
                    data: fieldAverage,
                    borderColor: '#666',
                    backgroundColor: 'rgba(102, 102, 102, 0.1)',
                    borderWidth: 1,
                    fill: false,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
    
    // Position Changes Chart
    const positionCtx = document.getElementById('positionChart');
    if (positionCtx) {
        const laps = Math.max(positionData.length, 5);
        const labels = Array.from({length: laps}, (_, i) => `Lap ${i + 1}`);
        const positions = positionData.length > 0 ? positionData : generatePositionData();
        
        charts.position = new Chart(positionCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Race Position',
                    data: positions,
                    borderColor: '#00ff87',
                    backgroundColor: 'rgba(0, 255, 135, 0.1)',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 1,
                        max: 20,
                        reverse: true,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
    
    // Tire Performance Chart
    const tirePerformanceCtx = document.getElementById('tirePerformanceChart');
    if (tirePerformanceCtx) {
        charts.tirePerformance = new Chart(tirePerformanceCtx, {
            type: 'line',
            data: {
                labels: Array.from({length: 15}, (_, i) => `Lap ${i + 1}`),
                datasets: [{
                    label: 'Soft Tires',
                    data: generateTireDegradationData('soft'),
                    borderColor: '#ff0000',
                    backgroundColor: 'rgba(255, 0, 0, 0.1)',
                    borderWidth: 2,
                    tension: 0.4
                }, {
                    label: 'Medium Tires',
                    data: generateTireDegradationData('medium'),
                    borderColor: '#ffd700',
                    backgroundColor: 'rgba(255, 215, 0, 0.1)',
                    borderWidth: 2,
                    tension: 0.4
                }, {
                    label: 'Hard Tires',
                    data: generateTireDegradationData('hard'),
                    borderColor: '#ffffff',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 2,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#ccc' }
                    }
                }
            }
        });
    }
    
    // Strategy Comparison Chart
    const strategyCtx = document.getElementById('strategyChart');
    if (strategyCtx) {
        charts.strategy = new Chart(strategyCtx, {
            type: 'radar',
            data: {
                labels: ['Speed', 'Consistency', 'Tire Management', 'Risk Level', 'Points Potential', 'Overtaking'],
                datasets: [{
                    label: 'Your Strategy',
                    data: [85, 78, 90, 65, 82, 75],
                    borderColor: '#dc143c',
                    backgroundColor: 'rgba(220, 20, 60, 0.2)',
                    borderWidth: 2
                }, {
                    label: 'Optimal Strategy',
                    data: [90, 85, 88, 70, 95, 85],
                    borderColor: '#00ff87',
                    backgroundColor: 'rgba(0, 255, 135, 0.2)',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#ffffff' }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.2)' },
                        pointLabels: { color: '#ffffff' },
                        ticks: { 
                            color: '#ccc',
                            backdropColor: 'transparent'
                        }
                    }
                }
            }
        });
    }
}

function updateTelemetryCharts() {
    // Update charts with new data during simulation
    if (charts.speed && telemetryData.speed.length > 0) {
        const labels = Array.from({length: telemetryData.speed.length}, (_, i) => `${i + 1}`);
        charts.speed.data.labels = labels;
        charts.speed.data.datasets[0].data = telemetryData.speed;
        charts.speed.update('none');
    }
    
    if (charts.brake && telemetryData.brake.length > 0) {
        const labels = Array.from({length: telemetryData.brake.length}, (_, i) => `${i + 1}`);
        charts.brake.data.labels = labels;
        charts.brake.data.datasets[0].data = telemetryData.brake;
        charts.brake.update('none');
    }
    
    if (charts.throttle && telemetryData.throttle.length > 0) {
        const labels = Array.from({length: telemetryData.throttle.length}, (_, i) => `${i + 1}`);
        charts.throttle.data.labels = labels;
        charts.throttle.data.datasets[0].data = telemetryData.throttle;
        charts.throttle.update('none');
    }
    
    if (charts.rpm && telemetryData.rpm.length > 0) {
        const labels = Array.from({length: telemetryData.rpm.length}, (_, i) => `${i + 1}`);
        charts.rpm.data.labels = labels;
        charts.rpm.data.datasets[0].data = telemetryData.rpm;
        charts.rpm.update('none');
    }
    
    if (charts.gForce && telemetryData.gForce.length > 0) {
        const labels = Array.from({length: telemetryData.gForce.length}, (_, i) => `${i + 1}`);
        charts.gForce.data.labels = labels;
        charts.gForce.data.datasets[0].data = telemetryData.gForce;
        charts.gForce.update('none');
    }
    
    // Update tire temperatures with random variation
    if (charts.tire) {
        const newTireTemps = [
            95 + Math.random() * 10,
            98 + Math.random() * 10,
            92 + Math.random() * 10,
            96 + Math.random() * 10
        ];
        charts.tire.data.datasets[0].data = newTireTemps;
        charts.tire.update('none');
    }
}

function destroyExistingCharts() {
    Object.keys(charts).forEach(key => {
        if (charts[key] && typeof charts[key].destroy === 'function') {
            charts[key].destroy();
            delete charts[key];
        }
    });
}

function destroyExistingAnalyticsCharts() {
    ['lapTime', 'position', 'tirePerformance', 'strategy'].forEach(key => {
        if (charts[key] && typeof charts[key].destroy === 'function') {
            charts[key].destroy();
            delete charts[key];
        }
    });
}

// Data Generation Functions
function generateLapTimeData() {
    const baseLapTime = 78.5;
    return Array.from({length: 5}, () => 
        (baseLapTime + Math.random() * 2).toFixed(3)
    );
}

function generatePositionData() {
    const startingPosition = parseInt(document.getElementById('gridPosition').value) || 5;
    const positions = [startingPosition];
    
    for (let i = 1; i < 5; i++) {
        const lastPosition = positions[i - 1];
        const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        const newPosition = Math.max(1, Math.min(20, lastPosition + change));
        positions.push(newPosition);
    }
    
    return positions;
}

function generateTireDegradationData(compound) {
    const degradationRates = {
        soft: 0.08,
        medium: 0.05,
        hard: 0.03
    };
    
    const rate = degradationRates[compound] || 0.05;
    const data = [100];
    
    for (let i = 1; i < 15; i++) {
        const degradation = rate * i * 10 + Math.random() * 5;
        data.push(Math.max(0, 100 - degradation));
    }
    
    return data;
}

// Utility Functions
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = (seconds % 60).toFixed(3);
    return `${minutes}:${secs.padStart(6, '0')}`;
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
});

// Cleanup on page unload
window.addEventListener('beforeunload', function() {
    if (simulationInterval) {
        clearInterval(simulationInterval);
    }
    destroyExistingCharts();
});