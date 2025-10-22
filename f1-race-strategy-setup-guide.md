# F1 Race Strategy Simulator - Local Setup Guide

## Project Structure
Create the following folder structure in VS Code:

```
f1-race-strategy/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── (images if needed)
```

## Setup Instructions

### Prerequisites
- **VS Code** installed on your computer
- **Live Server Extension** for VS Code (recommended)

### Installation Steps

1. **Create Project Folder**
   ```bash
   mkdir f1-race-strategy
   cd f1-race-strategy
   ```

2. **Install Live Server Extension in VS Code**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install the extension by Ritwick Dey

3. **Create the Files**
   - Create `index.html`
   - Create `styles.css`  
   - Create `script.js`
   - Copy the provided code into each file

4. **Run the Application**
   - Open the project folder in VS Code
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Your browser will automatically open the application

### Alternative Running Methods

**Option 1: Direct Browser Opening**
- Simply double-click `index.html` to open in your default browser

**Option 2: Python HTTP Server**
```bash
# In the project directory
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

**Option 3: Node.js HTTP Server**
```bash
# Install http-server globally
npm install -g http-server

# In the project directory
http-server
# Then open the provided localhost URL
```

## Features Included

### ✅ Core Features
- **Driver & Team Selection** - Choose from all 20 F1 drivers and 10 teams
- **Track Selection** - All 24 F1 circuits from 2025 calendar
- **Race Conditions Setup** - Weather, temperature, tire compounds
- **Strategy Selection** - 10 predefined racing strategies
- **Live Race Simulation** - Real-time race progression
- **Telemetry Dashboard** - Speed, braking, tire data visualization
- **Results Analysis** - Complete race results and strategy analysis
- **Competitor Analysis** - See what other drivers did

### 🎮 Interactive Elements
- Animated UI with racing-themed design
- Real-time charts and graphs
- Dynamic race simulation
- Strategic decision making
- Performance analytics

## Customization Options

### Adding New Tracks
Edit the `tracks` array in `script.js`:
```javascript
tracks.push({
    name: "Your Custom GP",
    circuit: "Custom Circuit Name",
    location: "Your Location",
    length: 5.5,
    laps: 60
});
```

### Adding New Strategies
Edit the `strategies` array in `script.js`:
```javascript
strategies.push({
    name: "Custom Strategy",
    description: "Your strategy description",
    pitStops: [15, 35],
    tireSequence: ["soft", "medium", "hard"]
});
```

### Modifying Driver Performance
Edit driver stats in the `drivers` array:
```javascript
{
    name: "Driver Name",
    team: "Team Name",
    skillLevel: 95, // 0-100
    strategyPreference: "aggressive" // aggressive/balanced/conservative
}
```

## Troubleshooting

### Common Issues

**Charts not displaying:**
- Ensure Chart.js CDN is loading (check browser console)
- Verify internet connection for CDN resources

**Live Server not working:**
- Make sure Live Server extension is installed
- Try refreshing VS Code and reopening the file

**Styling issues:**
- Clear browser cache (Ctrl+F5)
- Check if styles.css is in the same directory as index.html

**JavaScript errors:**
- Open browser developer tools (F12)
- Check console for error messages
- Ensure all files are in correct locations

### Browser Compatibility
- **Recommended**: Chrome, Firefox, Safari (latest versions)
- **Minimum**: Any modern browser with ES6 support
- **Mobile**: Responsive design works on tablets and phones

## Project Extensions

### Potential Enhancements
1. **Backend Integration** - Add Node.js/Express server for data persistence
2. **Real F1 Data** - Integrate with FastF1 API for historical race data
3. **Machine Learning** - Add predictive analytics for strategy optimization
4. **Multiplayer Mode** - Allow multiple users to compete
5. **Advanced Telemetry** - More detailed car performance data
6. **3D Visualization** - Three.js integration for track visualization

### Advanced Setup (Optional)
For a more robust development environment:

```bash
# Initialize npm project
npm init -y

# Install development dependencies
npm install --save-dev live-server
npm install chart.js

# Add scripts to package.json
"scripts": {
    "start": "live-server",
    "dev": "live-server --port=3000"
}

# Run with npm
npm start
```

## Learning Objectives

This project demonstrates:
- **Frontend Web Development** (HTML, CSS, JavaScript)
- **Data Visualization** (Chart.js integration)
- **Interactive UI/UX Design**
- **Racing Strategy Analysis**
- **Real-time Data Simulation**
- **Responsive Web Design**

Perfect for showcasing web development and data science skills in your portfolio!

## Support

If you encounter any issues:
1. Check the browser console for errors (F12)
2. Ensure all files are saved with correct names
3. Verify Live Server extension is working
4. Try opening in a different browser
5. Clear browser cache and refresh

Happy Racing! 🏎️🏁