# 🏎️ F1 Race Strategy Simulator

![F1 Simulator Banner](https://img.shields.io/badge/F1-Race%20Strategy%20Simulator-dc143c?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Im0yIDkgMy04IDMgOHYxMWgtNnYtMTF6bTEwIDBoNGwtMiA4aC00bDItOHptNS0yaDN2Mmgtdjl6Ii8+PC9zdmc+)

A comprehensive Formula 1 race strategy simulation application featuring **real-time telemetry**, **advanced analytics**, **authentic F1 data**, and **professional racing visuals**. Built with modern web technologies to demonstrate data science concepts in an engaging motorsports context.

---

## 🏁 **Live Demo**

**🚀 [Try the Simulator Here](#)** *(Add your deployed URL)*

![F1 Simulator Screenshot](https://via.placeholder.com/800x500/0a0a0a/dc143c?text=F1+Race+Strategy+Simulator)

---

## ✨ **Features**

### 🏎️ **Complete F1 2025 Integration**
- ✅ **20 F1 Drivers** with authentic skill ratings and nationalities
- ✅ **10 F1 Teams** with official colors and branding
- ✅ **24 F1 Circuits** from the complete 2025 calendar
- ✅ **10 Racing Strategies** from aggressive attacks to championship focus

### 📊 **Professional Telemetry System**
- ✅ **Real-time Data Collection** during race simulation
- ✅ **6 Telemetry Charts**: Speed, Brake, Tire Temperature, Throttle, RPM, G-Force
- ✅ **Live Chart Updates** with smooth 60fps animations
- ✅ **Authentic F1 Dashboard** styling with carbon fiber aesthetics

### 🏁 **Advanced Race Simulation**
- ✅ **Multi-Driver Racing** with all 20 F1 drivers competing
- ✅ **Dynamic Race Events**: Safety cars, weather changes, DRS activation
- ✅ **Pit Stop Strategy**: Track your stops and competitor pit windows
- ✅ **Real-time Position Updates** with authentic F1 timing graphics

### 📈 **Comprehensive Analytics**
- ✅ **Lap Time Analysis** comparing your performance vs field average
- ✅ **Position Tracking** showing strategic decision impact
- ✅ **Tire Performance** degradation curves for all compounds
- ✅ **Strategy Comparison** radar charts vs optimal approaches

### 🎨 **Professional UI/UX**
- ✅ **Carbon Black Theme** with racing red accents
- ✅ **F1-Style Graphics** with team colors and national flags
- ✅ **Responsive Design** works on desktop, tablet, and mobile
- ✅ **Smooth Animations** with racing-inspired visual effects

---

## 🛠️ **Technologies Used**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chart.js&logoColor=white)

### **Frontend Stack**
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern styling with animations, gradients, and responsive design
- **JavaScript ES6+**: Interactive functionality and real-time data processing
- **Chart.js**: Professional data visualization library for telemetry and analytics

### **Key Features**
- **Responsive Design**: Mobile-first approach with desktop enhancement
- **Real-time Charts**: 60fps smooth data visualization updates
- **Local Storage**: Saves user preferences and simulation history
- **Performance Optimized**: Efficient chart rendering and memory management

---

## 🚀 **Quick Start**

### **Prerequisites**
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Code editor (VS Code recommended)
- Live Server extension (optional but recommended)

### **Option 1: Direct Browser (Simplest)**
```bash
# Clone the repository
git clone https://github.com/AryanPatill/f1-race-strategy-simulator.git
cd f1-race-strategy-simulator

# Open in browser
open index-fixed.html
# or double-click index-fixed.html
```

### **Option 2: VS Code Live Server (Recommended)**
```bash
# Clone the repository
git clone https://github.com/AryanPatill/f1-race-strategy-simulator.git
cd f1-race-strategy-simulator

# Open in VS Code
code .

# Install Live Server extension if not already installed
# Right-click on index-fixed.html → "Open with Live Server"
```

### **Option 3: Python HTTP Server**
```bash
# Clone and navigate to project
git clone https://github.com/AryanPatill/f1-race-strategy-simulator.git
cd f1-race-strategy-simulator

# Start Python server
python -m http.server 8000

# Open browser to http://localhost:8000
```

### **Option 4: Node.js HTTP Server**
```bash
# Install http-server globally
npm install -g http-server

# Clone and navigate to project
git clone https://github.com/AryanPatill/f1-race-strategy-simulator.git
cd f1-race-strategy-simulator

# Start server
http-server -p 8000

# Open browser to http://localhost:8000
```

---

## 📖 **How to Use**

### **🏁 Step 1: Race Setup**
1. **Choose Your Driver**: Select from all 20 current F1 drivers
2. **Pick Your Team**: Choose your favorite F1 constructor
3. **Select Circuit**: Pick from 24 F1 tracks worldwide
4. **Set Conditions**: Configure weather, temperature, tires, grid position
5. **Choose Strategy**: Select from 10 pre-defined racing strategies

### **🏎️ Step 2: Live Race Simulation**
1. Click **"START SIMULATION"** to begin the race
2. Watch real-time race progression with live telemetry
3. Monitor position changes and competitor strategies
4. Control simulation speed (1x to 10x) and pause/resume
5. Track pit stops: yours and your competitors'

### **📊 Step 3: Telemetry Analysis**
1. Switch to **Telemetry** tab during or after simulation
2. Monitor 6 real-time charts: Speed, Brake, Tire Temperature, etc.
3. Analyze performance data and strategic decisions
4. Compare with optimal racing parameters

### **🏆 Step 4: Results & Analytics**
1. Review comprehensive race results and final classification
2. Analyze your strategy effectiveness and position changes
3. Study pit stop analysis with exact timing data
4. Explore what-if scenarios for strategic improvements

---

## 📁 **Project Structure**

```
f1-race-strategy-simulator/
├── 📄 index-fixed.html         # Main application HTML
├── 🎨 styles-enhanced.css      # Enhanced CSS with carbon theme
├── ⚙️ script-fixed.js          # Core JavaScript functionality
├── 📚 README.md                # Project documentation
├── 🖼️ assets/                  # Images and media files
│   └── screenshots/            # Application screenshots
└── 📋 docs/                    # Additional documentation
    ├── FEATURES.md             # Detailed feature list
    ├── API.md                  # Internal API documentation
    └── CHANGELOG.md            # Version history
```

---

## 🎮 **Core Features Deep Dive**

### **🏎️ Race Simulation Engine**
```javascript
// Real-time simulation with 20 competing drivers
function updateSimulation() {
    // Generate authentic race progression
    // Track positions, pit stops, and events
    // Update telemetry data every lap
    // Calculate strategic outcomes
}
```

### **📊 Telemetry Data Collection**
```javascript
// Professional F1-style telemetry
const telemetryData = {
    speed: [],      // km/h readings
    brake: [],      // Brake pressure %
    throttle: [],   // Throttle position %
    rpm: [],        // Engine RPM
    gForce: [],     // Lateral G-Force
    tireTemp: []    // Tire temperatures °C
};
```

### **🏁 Strategic Decision Making**
- **Pit Stop Optimization**: Timing windows and tire strategy
- **Weather Adaptation**: Dynamic strategy changes
- **Risk Assessment**: Calculate probability outcomes
- **Competitor Analysis**: AI-driven opponent strategies

---

## 🌟 **Screenshots**

### **Race Setup Interface**
![Setup](https://via.placeholder.com/600x400/0a0a0a/dc143c?text=Race+Setup+Interface)

*Professional race setup with driver selection, track choice, and strategy planning*

### **Live Race Simulation**
![Live Race](https://via.placeholder.com/600x400/0a0a0a/00ff87?text=Live+Race+Simulation)

*Real-time race progression with live standings and pit stop tracking*

### **Telemetry Dashboard**
![Telemetry](https://via.placeholder.com/600x400/0a0a0a/3b82f6?text=Telemetry+Dashboard)

*Professional F1-style telemetry with 6 real-time data visualizations*

### **Analytics & Results**
![Analytics](https://via.placeholder.com/600x400/0a0a0a/8b5cf6?text=Analytics+Results)

*Comprehensive race analysis with strategy comparison and performance metrics*

---

## 🔧 **Customization**

### **Adding New Drivers**
```javascript
// Add to drivers array in script-fixed.js
drivers.push({
    name: 'New Driver',
    team: 'Team Name',
    number: 99,
    skill: 85,
    nationality: 'country'
});
```

### **Creating Custom Strategies**
```javascript
// Add to strategies array
strategies.push({
    name: 'Custom Strategy',
    description: 'Your strategy description',
    pitStops: [15, 35],
    tireSequence: ['soft', 'medium', 'hard'],
    riskLevel: 'Medium',
    successRate: 0.75,
    icon: '🎯'
});
```

### **Adding New Circuits**
```javascript
// Add to tracks array
tracks.push({
    name: 'Custom GP',
    circuit: 'Custom Circuit',
    location: 'Location, Country',
    length: 5.5,
    laps: 60,
    turns: 15,
    country: 'country'
});
```

---

## 🎯 **Educational Applications**

### **Data Science Concepts Demonstrated**
- ✅ **Real-time Data Processing**: Stream processing and visualization
- ✅ **Statistical Analysis**: Performance metrics and probability calculations  
- ✅ **Decision Trees**: Strategic choice optimization
- ✅ **Monte Carlo Methods**: Race outcome simulation
- ✅ **Data Visualization**: Professional dashboard creation

### **Perfect For**
- 🎓 **Data Science Students**: Practical application of theoretical concepts
- 📊 **Analytics Portfolio**: Showcase technical skills in engaging context
- 🏎️ **Motorsports Fans**: Deep dive into F1 strategic complexity
- 💻 **Web Development**: Modern frontend techniques and responsive design
- 🤖 **AI/ML Projects**: Strategic decision-making algorithms

---

## 🔮 **Future Enhancements**

### **Planned Features**
- [ ] **Machine Learning Integration**: AI-powered strategy recommendations
- [ ] **Real F1 Data**: FastF1 API integration for historical accuracy  
- [ ] **Multiplayer Mode**: Compete against other users in real-time
- [ ] **3D Track Visualization**: Three.js integration for immersive experience
- [ ] **Championship Mode**: Full season simulation with points standings
- [ ] **Advanced Weather**: More sophisticated weather modeling
- [ ] **Team Management**: Manage both drivers with coordinated strategies

### **Technical Roadmap**
- [ ] **Backend Integration**: Node.js/Express server for data persistence
- [ ] **Database Storage**: Race history and user statistics
- [ ] **Mobile App**: React Native companion application
- [ ] **API Development**: RESTful API for external integrations
- [ ] **Cloud Deployment**: AWS/Azure hosting with CDN

---

## 🤝 **Contributing**

We welcome contributions! Here's how you can help:

### **Ways to Contribute**
1. 🐛 **Bug Reports**: Found an issue? Open a GitHub issue
2. 💡 **Feature Requests**: Suggest new features or improvements
3. 🔧 **Code Contributions**: Submit pull requests with enhancements
4. 📖 **Documentation**: Improve README, add tutorials, or create guides
5. 🎨 **Design**: UI/UX improvements and visual enhancements

### **Getting Started**
```bash
# Fork the repository
# Clone your fork
git clone https://github.com/yourusername/f1-race-strategy-simulator.git

# Create a feature branch
git checkout -b feature/amazing-feature

# Make your changes
# Commit and push
git commit -m "Add amazing feature"
git push origin feature/amazing-feature

# Open a Pull Request
```

### **Development Guidelines**
- Follow existing code style and structure
- Test your changes across different browsers
- Update documentation for new features
- Ensure responsive design principles
- Add comments for complex functionality

---

## 📄 **License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Aryan Santosh Patil

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 **About the Developer**

**Aryan Santosh Patil**  
🎓 Data Science Graduate Student at Rochester Institute of Technology  
🏎️ Motorsport enthusiast and ML fanboy with a passion for AI - love working on data and getting creative

### **Connect with Me**
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AryanPatill)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aryanpatil18)

### **Other Projects**
- 🤖 **Machine Learning Models**: Predictive analytics and classification systems
- 📊 **Data Visualization**: Interactive dashboards and statistical analysis
- 🏎️ **Sports Analytics**: F1 performance analysis and race prediction models
- 💻 **Web Applications**: Full-stack development with modern frameworks

---

## 🙏 **Acknowledgments**

- **Formula 1**: For the inspiration and strategic complexity that makes this sport fascinating
- **Chart.js Team**: For the excellent data visualization library
- **F1 Community**: For technical insights, data sources, and racing knowledge
- **RIT Data Science Program**: For the educational foundation and analytical thinking
- **Open Source Community**: For the tools, libraries, and inspiration

---

## 📊 **Project Statistics**

![Lines of Code](https://img.shields.io/badge/Lines%20of%20Code-2500%2B-brightgreen?style=for-the-badge)
![Languages](https://img.shields.io/badge/Languages-HTML%20%7C%20CSS%20%7C%20JavaScript-blue?style=for-the-badge)
![Browser Support](https://img.shields.io/badge/Browser%20Support-95%25%2B-success?style=for-the-badge)
![Mobile Ready](https://img.shields.io/badge/Mobile-Ready-orange?style=for-the-badge)

---

## 🏁 **Start Your F1 Journey**

Ready to experience the strategic complexity of Formula 1 racing? 

**🚀 [Launch the Simulator](#) and start making strategic decisions that could win you the championship!**

*"In Formula 1, it's not just about being fast - it's about being smart. Strategy wins races."*

---

<div align="center">

**⭐ If you found this project helpful, please give it a star! ⭐**

![F1 Divider](https://img.shields.io/badge/🏎️-═══════════════════════════════════-dc143c?style=for-the-badge)

*Built with ❤️ for the F1 community and data science enthusiasts*

![Visitor Count](https://visitor-badge.laobi.icu/badge?page_id=AryanPatill.f1-race-strategy-simulator)

</div>