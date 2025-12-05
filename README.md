# 🧘 Aether Focus - Interactive Meditation & Breathing Guide

An immersive meditation and breathing application featuring beautiful particle visualizations, guided breathing patterns, and ambient soundscapes. Perfect for children learning to focus, yoga practitioners deepening their practice, and anyone seeking mindfulness and relaxation.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-blue)
![MediaPipe](https://img.shields.io/badge/MediaPipe-Hand_Tracking-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## ✨ Features

### 🎯 Meditation Presets
Choose from 5 scientifically-designed breathing patterns:
- **Children's Focus** (5 min) - Gentle 4-4-4-4 box breathing
- **Yoga Breathing** (10 min) - Classic 4-7-8 pranayama
- **Deep Meditation** (15 min) - Extended 6-6-6-6 breath cycles
- **Calm Ocean** (8 min) - Wave-like 5-2-5-2 breathing
- **Forest Bathing** (12 min) - Natural 5-5-5-5 rhythm

### 🌬️ Breathing Guide
- Visual breathing circle that expands/contracts with your breath
- Real-time countdown timer for each phase
- Automatic phase transitions (Inhale → Hold → Exhale → Hold)
- Synchronized particle animations

### 🎨 Particle Visualizations
12 beautiful 3D particle formations:
- ❤️ Heart - Compassion and love
- 🪷 Lotus - Spiritual growth
- 🌀 Spiral - Fibonacci meditation
- 🕉️ OM Symbol - Traditional yoga practice
- 🌸 Flower - Natural beauty
- 🪐 Saturn - Cosmic wonder
- 🎆 Fireworks - Celebration
- 🌐 Sphere - Unity
- And more!

### 🎵 **Ambient Soundscapes** ✨ *NEW - FIXED*
Enhance your meditation with calming background sounds:
- 🌊 **Ocean Waves** - Calming ocean sounds for deep relaxation
- 🌧️ **Rain** - Gentle rainfall for peaceful meditation
- 🌲 **Forest** - Forest ambience with birds for grounding
- 🔔 **Meditation Bells** - Tibetan singing bowls for traditional practice
- 🌫️ **White Noise** - Pure white noise for focus
- 🔇 **Silence** - No sound for pure visual meditation

**Features:**
- Toggle soundscapes on/off with one click
- Adjustable volume control
- Seamless looping audio
- High-quality royalty-free sounds from Mixkit

### 🖐️ Hand Gesture Controls (Optional)
Control particles with your webcam using MediaPipe hand tracking:
- **Open Hand** - Particles expand outward
- **Closed Fist** - Particles contract together
- **Two Hands** - Move apart to zoom in, together to zoom out
- **Pinch** - Control particle size dynamically

### 📊 Session Tracking
- Real-time timer (MM:SS format)
- Breath cycle counter
- Auto-completion after preset duration
- Session summary on completion

### 📸 Capture & Record
- **Screenshot (SNAP)** - Capture beautiful particle visualizations
- **Video Recording (REC)** - Record your meditation sessions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Modern web browser with WebGL support
- (Optional) Webcam for hand tracking

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd aether-gestural-engine
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### First Session

1. **Allow camera access** (optional) - For hand tracking features
2. **Click "MEDITATION MODE"** - Opens the presets panel
3. **Choose a preset** - Start with "Children's Focus" for beginners
4. **Enable soundscape** (optional) - Click the sound button and select your preferred ambient sound
5. **Follow the breathing guide** - Watch the circle and breathe with it
6. **Relax and focus** - Let the visuals and sounds guide you

## 🎨 Color Modes

- **Solid** - Single color (customizable)
- **Rainbow** - Vibrant spectrum
- **Sunset** - Warm oranges and purples
- **Ocean** - Cool blues and teals
- **Chakra** - 7 chakra colors (Root to Crown)
- **Calm** - Soft blues and purples
- **Forest** - Greens and earth tones

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (React 18)
- **3D Graphics**: Three.js
- **Hand Tracking**: MediaPipe Tasks Vision
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Audio**: HTML5 Audio API
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
aether-gestural-engine/
├── app/
│   ├── components/
│   │   ├── GesturalParticleSystem.tsx    # Main particle system
│   │   └── GesturalParticleSystem.module.css
│   ├── how-to/
│   │   └── page.tsx                       # How-to guide page
│   ├── layout.tsx
│   └── page.tsx                           # Home page
├── public/                                 # Static assets
├── QUICK_START.md                         # Quick start guide
├── MEDITATION_GUIDE.md                    # Meditation instructions
└── README.md                              # This file
```

## 🎯 Use Cases

### For Children (Ages 6+)
- Improve focus and attention span
- Develop emotional regulation skills
- Better academic performance
- Improved sleep quality

### For Yoga Practitioners
- Enhanced pranayama practice
- Deeper meditation states
- Chakra awareness development
- Progress tracking

### For Everyone
- Stress and anxiety reduction
- Better heart health
- Mental clarity
- Improved mood

## 🔧 Configuration

### Customizing Particle Count
Edit `PARTICLE_COUNT` in `GesturalParticleSystem.tsx`:
```typescript
const PARTICLE_COUNT = 35000; // Adjust for performance
```

### Adding Custom Sounds
To add your own ambient sounds:
1. Place audio files in `public/sounds/`
2. Update the `soundscapes` array in `GesturalParticleSystem.tsx`

## 🐛 Troubleshooting

### Camera not working
- Ensure browser has camera permissions
- Try a different browser (Chrome/Edge recommended)
- Check if another app is using the camera

### Sounds not playing
- Check browser audio permissions
- Ensure volume is not muted
- Try refreshing the page

### Performance issues
- Reduce `PARTICLE_COUNT` in the code
- Close other browser tabs
- Use a device with better GPU

## 📚 Documentation

- [Quick Start Guide](./QUICK_START.md) - Get started in 5 minutes
- [Meditation Guide](./MEDITATION_GUIDE.md) - Detailed meditation instructions
- [How-To Page](http://localhost:3000/how-to) - Interactive guide (when running)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **Three.js** - 3D graphics library
- **MediaPipe** - Hand tracking technology
- **Mixkit** - Royalty-free ambient sounds
- **Next.js** - React framework
- Inspired by traditional meditation and pranayama practices

## 🔗 Links

- [Live Demo](#) - Coming soon
- [Documentation](./QUICK_START.md)
- [Report Bug](https://github.com/your-repo/issues)
- [Request Feature](https://github.com/your-repo/issues)

---

**Made with ❤️ for mindfulness and well-being**

*Start your meditation journey today!* 🧘‍♀️✨
