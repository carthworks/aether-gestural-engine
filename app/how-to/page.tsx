'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './HowTo.module.css';

export default function HowToPage() {
    const [activeSection, setActiveSection] = useState('overview');

    const scrollToSection = (sectionId: string) => {
        setActiveSection(sectionId);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className={styles.container}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <Link href="/" className={styles.logo}>
                        <h1>AETHER FOCUS</h1>
                        <span>Meditation & Breathing Guide</span>
                    </Link>
                    <Link href="/" className={styles.backButton}>
                        <span className="material-icons">arrow_back</span>
                        Back to App
                    </Link>
                </div>
            </header>

            <div className={styles.mainContent}>
                {/* Left Navigation */}
                <nav className={styles.sidebar}>
                    <div className={styles.sidebarSticky}>
                        <h3 className={styles.navTitle}>Contents</h3>
                        <ul className={styles.navList}>
                            <li>
                                <button
                                    onClick={() => scrollToSection('overview')}
                                    className={activeSection === 'overview' ? styles.active : ''}
                                >
                                    <span className="material-icons">info</span>
                                    Overview
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('getting-started')}
                                    className={activeSection === 'getting-started' ? styles.active : ''}
                                >
                                    <span className="material-icons">play_circle</span>
                                    Getting Started
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('meditation-presets')}
                                    className={activeSection === 'meditation-presets' ? styles.active : ''}
                                >
                                    <span className="material-icons">self_improvement</span>
                                    Meditation Presets
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('breathing-guide')}
                                    className={activeSection === 'breathing-guide' ? styles.active : ''}
                                >
                                    <span className="material-icons">air</span>
                                    Breathing Guide
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('controls')}
                                    className={activeSection === 'controls' ? styles.active : ''}
                                >
                                    <span className="material-icons">touch_app</span>
                                    Controls & Features
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('tutorials')}
                                    className={activeSection === 'tutorials' ? styles.active : ''}
                                >
                                    <span className="material-icons">school</span>
                                    Tutorials
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('benefits')}
                                    className={activeSection === 'benefits' ? styles.active : ''}
                                >
                                    <span className="material-icons">favorite</span>
                                    Benefits
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('tips')}
                                    className={activeSection === 'tips' ? styles.active : ''}
                                >
                                    <span className="material-icons">lightbulb</span>
                                    Tips & Best Practices
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('faq')}
                                    className={activeSection === 'faq' ? styles.active : ''}
                                >
                                    <span className="material-icons">help</span>
                                    FAQ
                                </button>
                            </li>
                        </ul>
                    </div>
                </nav>

                {/* Right Content */}
                <main className={styles.content}>
                    {/* Overview Section */}
                    <section id="overview" className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <span className="material-icons">info</span>
                            Overview
                        </h2>
                        <div className={styles.card}>
                            <p className={styles.lead}>
                                Aether Focus is an interactive meditation and breathing guide that uses beautiful particle visualizations
                                to help you focus, relax, and practice mindfulness. Perfect for children learning to focus and yoga
                                practitioners deepening their practice.
                            </p>
                            <div className={styles.featureGrid}>
                                <div className={styles.featureCard}>
                                    <span className="material-icons">child_care</span>
                                    <h4>For Children</h4>
                                    <p>Gentle breathing exercises designed for young minds (ages 6+)</p>
                                </div>
                                <div className={styles.featureCard}>
                                    <span className="material-icons">spa</span>
                                    <h4>For Yoga</h4>
                                    <p>Traditional pranayama techniques with visual guidance</p>
                                </div>
                                <div className={styles.featureCard}>
                                    <span className="material-icons">psychology</span>
                                    <h4>For Focus</h4>
                                    <p>Improve concentration and reduce stress with guided sessions</p>
                                </div>
                                <div className={styles.featureCard}>
                                    <span className="material-icons">bedtime</span>
                                    <h4>For Sleep</h4>
                                    <p>Calming breathing patterns to help you wind down</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Getting Started Section */}
                    <section id="getting-started" className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <span className="material-icons">play_circle</span>
                            Getting Started
                        </h2>
                        <div className={styles.card}>
                            <h3>Quick Start in 3 Steps</h3>
                            <div className={styles.stepsList}>
                                <div className={styles.step}>
                                    <div className={styles.stepNumber}>1</div>
                                    <div className={styles.stepContent}>
                                        <h4>Open the App</h4>
                                        <p>Navigate to the main page and allow camera access when prompted (optional for hand tracking)</p>
                                    </div>
                                </div>
                                <div className={styles.step}>
                                    <div className={styles.stepNumber}>2</div>
                                    <div className={styles.stepContent}>
                                        <h4>Click "MEDITATION MODE"</h4>
                                        <p>Find the button at the top center of the screen to open the meditation presets panel</p>
                                    </div>
                                </div>
                                <div className={styles.step}>
                                    <div className={styles.stepNumber}>3</div>
                                    <div className={styles.stepContent}>
                                        <h4>Choose a Preset & Begin</h4>
                                        <p>Select a meditation preset that fits your needs and follow the breathing guide</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Meditation Presets Section */}
                    <section id="meditation-presets" className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <span className="material-icons">self_improvement</span>
                            Meditation Presets
                        </h2>
                        <div className={styles.card}>
                            <p className={styles.intro}>
                                Choose from 5 scientifically-designed breathing patterns, each tailored for specific purposes:
                            </p>

                            <div className={styles.presetList}>
                                <div className={styles.preset}>
                                    <div className={styles.presetHeader}>
                                        <span className="material-icons">child_care</span>
                                        <h3>Children's Focus</h3>
                                        <span className={styles.badge}>5 min</span>
                                    </div>
                                    <p className={styles.presetDesc}>Gentle 4-4-4-4 box breathing pattern</p>
                                    <div className={styles.presetDetails}>
                                        <div className={styles.detailItem}>
                                            <strong>Pattern:</strong> Inhale 4s → Hold 4s → Exhale 4s → Hold 4s
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Visual:</strong> Rainbow colors + Heart shape
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Best For:</strong> Beginners, children, quick focus breaks
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.preset}>
                                    <div className={styles.presetHeader}>
                                        <span className="material-icons">self_improvement</span>
                                        <h3>Yoga Breathing</h3>
                                        <span className={styles.badge}>10 min</span>
                                    </div>
                                    <p className={styles.presetDesc}>Classic 4-7-8 pranayama technique</p>
                                    <div className={styles.presetDetails}>
                                        <div className={styles.detailItem}>
                                            <strong>Pattern:</strong> Inhale 4s → Hold 7s → Exhale 8s
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Visual:</strong> Chakra colors + Lotus shape
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Best For:</strong> Yoga practice, anxiety relief, sleep preparation
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.preset}>
                                    <div className={styles.presetHeader}>
                                        <span className="material-icons">spa</span>
                                        <h3>Deep Meditation</h3>
                                        <span className={styles.badge}>15 min</span>
                                    </div>
                                    <p className={styles.presetDesc}>Extended 6-6-6-6 breath cycles</p>
                                    <div className={styles.presetDetails}>
                                        <div className={styles.detailItem}>
                                            <strong>Pattern:</strong> Inhale 6s → Hold 6s → Exhale 6s → Hold 6s
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Visual:</strong> Calm blues/purples + Buddha shape
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Best For:</strong> Deep meditation, advanced practice, mental clarity
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.preset}>
                                    <div className={styles.presetHeader}>
                                        <span className="material-icons">waves</span>
                                        <h3>Calm Ocean</h3>
                                        <span className={styles.badge}>8 min</span>
                                    </div>
                                    <p className={styles.presetDesc}>Wave-like 5-2-5-2 breathing</p>
                                    <div className={styles.presetDetails}>
                                        <div className={styles.detailItem}>
                                            <strong>Pattern:</strong> Inhale 5s → Hold 2s → Exhale 5s → Hold 2s
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Visual:</strong> Ocean gradients + Spiral shape
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Best For:</strong> Relaxation, visualization, stress relief
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.preset}>
                                    <div className={styles.presetHeader}>
                                        <span className="material-icons">nature</span>
                                        <h3>Forest Bathing</h3>
                                        <span className={styles.badge}>12 min</span>
                                    </div>
                                    <p className={styles.presetDesc}>Natural 5-5-5-5 rhythm</p>
                                    <div className={styles.presetDetails}>
                                        <div className={styles.detailItem}>
                                            <strong>Pattern:</strong> Inhale 5s → Hold 5s → Exhale 5s → Hold 5s
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Visual:</strong> Forest greens + Flower shape
                                        </div>
                                        <div className={styles.detailItem}>
                                            <strong>Best For:</strong> Grounding, nature connection, balance
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Breathing Guide Section */}
                    <section id="breathing-guide" className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <span className="material-icons">air</span>
                            Breathing Guide
                        </h2>
                        <div className={styles.card}>
                            <h3>How the Breathing Guide Works</h3>
                            <p>The breathing guide is a visual circle that appears in the center of your screen during meditation sessions:</p>

                            <div className={styles.breathingPhases}>
                                <div className={styles.phase}>
                                    <div className={styles.phaseIcon}>🌬️</div>
                                    <h4>Inhale</h4>
                                    <p>The circle expands smoothly. Breathe in through your nose as the circle grows.</p>
                                </div>
                                <div className={styles.phase}>
                                    <div className={styles.phaseIcon}>⏸️</div>
                                    <h4>Hold</h4>
                                    <p>The circle pauses at its current size. Hold your breath comfortably.</p>
                                </div>
                                <div className={styles.phase}>
                                    <div className={styles.phaseIcon}>💨</div>
                                    <h4>Exhale</h4>
                                    <p>The circle contracts gently. Breathe out slowly through your mouth or nose.</p>
                                </div>
                                <div className={styles.phase}>
                                    <div className={styles.phaseIcon}>⏸️</div>
                                    <h4>Hold</h4>
                                    <p>The circle pauses again. Rest before the next inhale.</p>
                                </div>
                            </div>

                            <h3 className={styles.subsectionTitle}>Countdown Timer</h3>
                            <p>Each breath phase displays a countdown timer showing remaining seconds:</p>
                            <div className={styles.tip}>
                                <span className="material-icons">timer</span>
                                <div>
                                    <p><strong>Real-time Countdown:</strong> Large, glowing numbers count down from the phase duration to zero (e.g., 4s → 3s → 2s → 1s). This helps you know exactly when to transition to the next phase without guessing.</p>
                                    <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
                                        <li>Updates every second</li>
                                        <li>Visible and easy to read</li>
                                        <li>Automatically resets for each phase</li>
                                        <li>Perfect for beginners and children</li>
                                    </ul>
                                </div>
                            </div>

                            <div className={styles.tip}>
                                <span className="material-icons">lightbulb</span>
                                <p><strong>Pro Tip:</strong> The particles in the background also respond to your breathing, creating a synchronized visual experience that enhances focus.</p>
                            </div>

                            <h3 className={styles.subsectionTitle}>Particle Shapes</h3>
                            <p>Choose from 12 beautiful particle formations:</p>
                            <div className={styles.practiceGrid}>
                                <div className={styles.practiceCard}>
                                    <h4>❤️ Heart</h4>
                                    <p>Classic heart shape for compassion and love</p>
                                </div>
                                <div className={styles.practiceCard}>
                                    <h4>🪷 Lotus</h4>
                                    <p>Layered petals representing spiritual growth</p>
                                </div>
                                <div className={styles.practiceCard}>
                                    <h4>🌀 Spiral</h4>
                                    <p>Fibonacci spiral for deep meditation</p>
                                </div>
                                <div className={styles.practiceCard}>
                                    <h4>🕉️ OM Symbol</h4>
                                    <p>Sacred OM (ॐ) for traditional yoga practice</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Controls Section */}
                    <section id="controls" className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <span className="material-icons">touch_app</span>
                            Controls & Features
                        </h2>
                        <div className={styles.card}>
                            <h3>Main Controls</h3>
                            <div className={styles.controlsList}>
                                <div className={styles.control}>
                                    <span className="material-icons">self_improvement</span>
                                    <div>
                                        <h4>Meditation Mode Button</h4>
                                        <p>Toggle meditation mode on/off. Opens the presets panel when clicked.</p>
                                    </div>
                                </div>
                                <div className={styles.control}>
                                    <span className="material-icons">stop_circle</span>
                                    <div>
                                        <h4>Stop Session</h4>
                                        <p>End your current meditation session early. Shows session summary.</p>
                                    </div>
                                </div>
                                <div className={styles.control}>
                                    <span className="material-icons">photo_camera</span>
                                    <div>
                                        <h4>Screenshot (SNAP)</h4>
                                        <p>Capture the current particle visualization as an image.</p>
                                    </div>
                                </div>
                                <div className={styles.control}>
                                    <span className="material-icons">videocam</span>
                                    <div>
                                        <h4>Record (REC)</h4>
                                        <p>Start/stop video recording of your session.</p>
                                    </div>
                                </div>
                            </div>

                            <h3 className={styles.subsectionTitle}>Hand Gestures (Optional)</h3>
                            <p>If you have a webcam, you can control particles with hand gestures:</p>
                            <div className={styles.gesturesList}>
                                <div className={styles.gesture}>
                                    <span className="material-icons">front_hand</span>
                                    <div>
                                        <h4>Open Hand</h4>
                                        <p>Particles relax and expand outward</p>
                                    </div>
                                </div>

                                <div className={styles.gesture}>
                                    <span className="material-icons">back_hand</span>
                                    <div>
                                        <h4>Quick Session Steps</h4>
                                        <ol>
                                            <li>
                                                <strong>Open meditation mode</strong> - Click the meditation button
                                            </li>
                                            <li>
                                                <strong>Choose "Yoga Breathing"</strong> - 4-7-8 pranayama pattern
                                            </li>
                                            <li>
                                                <strong>Adopt proper posture:</strong>
                                                <ul>
                                                    <li>Sit cross-legged or in lotus position</li>
                                                    <li>Spine straight, shoulders relaxed</li>
                                                    <li>Hands on knees in chin mudra</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <strong>Focus on the chakra colors</strong> - Notice the energy visualization
                                            </li>
                                            <li>
                                                <strong>Follow the 4-7-8 pattern:</strong>
                                                <ul>
                                                    <li>Inhale through nose (4 seconds)</li>
                                                    <li>Hold breath (7 seconds)</li>
                                                    <li>Exhale slowly (8 seconds)</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <strong>Practice for 10 minutes</strong> - Build up gradually
                                            </li>
                                            <li>
                                                <strong>End mindfully</strong> - Take a moment before opening eyes
                                            </li>
                                        </ol>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.card}>
                                <h3>Tutorial 3: Bedtime Relaxation Routine</h3>
                                <ol className={styles.tutorialSteps}>
                                    <li>
                                        <strong>Dim the lights</strong> - Create a calming environment
                                    </li>
                                    <li>
                                        <strong>Lie down comfortably</strong> - In bed or on a mat
                                    </li>
                                    <li>
                                        <strong>Select "Calm Ocean"</strong> - 8-minute wave-like breathing
                                    </li>
                                    <li>
                                        <strong>Watch the ocean colors</strong> - Let the blue gradients soothe you
                                    </li>
                                    <li>
                                        <strong>Breathe with the waves:</strong>
                                        <ul>
                                            <li>Inhale like a wave rising (5 seconds)</li>
                                            <li>Brief pause (2 seconds)</li>
                                            <li>Exhale like a wave receding (5 seconds)</li>
                                            <li>Brief pause (2 seconds)</li>
                                        </ul>
                                    </li>
                                    <li>
                                        <strong>Let go of thoughts</strong> - Focus only on breath and visuals
                                    </li>
                                    <li>
                                        <strong>Complete the session</strong> - You'll feel ready for sleep
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </section>

                    {/* Benefits Section */}
                    <section id="benefits" className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <span className="material-icons">favorite</span>
                            Benefits & Science
                        </h2>
                        <div className={styles.card}>
                            <h3>For Children (Ages 6+)</h3>
                            <div className={styles.benefitsList}>
                                <div className={styles.benefit}>
                                    <span className="material-icons">psychology</span>
                                    <div>
                                        <h4>Improved Focus & Attention</h4>
                                        <p>Regular breathing exercises strengthen concentration abilities and reduce distractibility.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">sentiment_satisfied</span>
                                    <div>
                                        <h4>Emotional Regulation</h4>
                                        <p>Learn to calm down when upset, manage anxiety, and develop self-control.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">school</span>
                                    <div>
                                        <h4>Better Academic Performance</h4>
                                        <p>Enhanced focus leads to improved learning, memory retention, and test performance.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">bedtime</span>
                                    <div>
                                        <h4>Improved Sleep Quality</h4>
                                        <p>Calming breathing routines help children wind down and sleep better.</p>
                                    </div>
                                </div>
                            </div>

                            <h3 className={styles.subsectionTitle}>For Yoga Practitioners</h3>
                            <div className={styles.benefitsList}>
                                <div className={styles.benefit}>
                                    <span className="material-icons">air</span>
                                    <div>
                                        <h4>Enhanced Pranayama Practice</h4>
                                        <p>Visual guidance helps maintain proper breath timing and rhythm.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">self_improvement</span>
                                    <div>
                                        <h4>Deeper Meditation States</h4>
                                        <p>Consistent practice leads to improved meditation depth and mindfulness.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">energy_savings_leaf</span>
                                    <div>
                                        <h4>Chakra Awareness</h4>
                                        <p>Visual chakra colors help develop energy center awareness and balance.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">trending_up</span>
                                    <div>
                                        <h4>Progress Tracking</h4>
                                        <p>Monitor your practice duration and breath cycles to see improvement over time.</p>
                                    </div>
                                </div>
                            </div>

                            <h3 className={styles.subsectionTitle}>For Everyone</h3>
                            <div className={styles.benefitsList}>
                                <div className={styles.benefit}>
                                    <span className="material-icons">spa</span>
                                    <div>
                                        <h4>Stress & Anxiety Reduction</h4>
                                        <p>Controlled breathing activates the parasympathetic nervous system, reducing stress hormones.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">favorite</span>
                                    <div>
                                        <h4>Better Heart Health</h4>
                                        <p>Regular practice can lower blood pressure and improve cardiovascular function.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">psychology_alt</span>
                                    <div>
                                        <h4>Mental Clarity</h4>
                                        <p>Increased oxygen flow to the brain enhances cognitive function and decision-making.</p>
                                    </div>
                                </div>
                                <div className={styles.benefit}>
                                    <span className="material-icons">mood</span>
                                    <div>
                                        <h4>Improved Mood</h4>
                                        <p>Breathing exercises release endorphins and promote positive emotional states.</p>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.scienceBox}>
                                <h4>🔬 The Science Behind It</h4>
                                <p>
                                    Controlled breathing techniques have been scientifically proven to:
                                </p>
                                <ul>
                                    <li>Activate the vagus nerve, promoting relaxation</li>
                                    <li>Reduce cortisol (stress hormone) levels</li>
                                    <li>Increase heart rate variability (a marker of resilience)</li>
                                    <li>Improve oxygen delivery to tissues</li>
                                    <li>Enhance prefrontal cortex function (decision-making, focus)</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Tips Section */}
                    <section id="tips" className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <span className="material-icons">lightbulb</span>
                            Tips & Best Practices
                        </h2>
                        <div className={styles.card}>
                            <h3>Creating the Perfect Environment</h3>
                            <div className={styles.tipsList}>
                                <div className={styles.tipItem}>
                                    <span className="material-icons">volume_off</span>
                                    <div>
                                        <h4>Quiet Space</h4>
                                        <p>Find a location free from distractions and noise. Use headphones if needed.</p>
                                    </div>
                                </div>
                                <div className={styles.tipItem}>
                                    <span className="material-icons">light_mode</span>
                                    <div>
                                        <h4>Proper Lighting</h4>
                                        <p>Dim lights create a calming atmosphere. Avoid bright overhead lighting.</p>
                                    </div>
                                </div>
                                <div className={styles.tipItem}>
                                    <span className="material-icons">chair</span>
                                    <div>
                                        <h4>Comfortable Seating</h4>
                                        <p>Use a cushion, chair, or yoga mat. Ensure your spine is straight but relaxed.</p>
                                    </div>
                                </div>
                                <div className={styles.tipItem}>
                                    <span className="material-icons">thermostat</span>
                                    <div>
                                        <h4>Comfortable Temperature</h4>
                                        <p>Not too hot or cold. Wear comfortable, loose-fitting clothing.</p>
                                    </div>
                                </div>
                            </div>

                            <h3 className={styles.subsectionTitle}>Building a Consistent Practice</h3>
                            <div className={styles.practiceGrid}>
                                <div className={styles.practiceCard}>
                                    <h4>⏰ Same Time Daily</h4>
                                    <p>Practice at the same time each day to build a habit. Morning or evening works best.</p>
                                </div>
                                <div className={styles.practiceCard}>
                                    <h4>📅 Start Small</h4>
                                    <p>Begin with 5-minute sessions. Gradually increase duration as you become comfortable.</p>
                                </div>
                                <div className={styles.practiceCard}>
                                    <h4>📝 Track Progress</h4>
                                    <p>Keep a journal noting how you feel before and after each session.</p>
                                </div>
                                <div className={styles.practiceCard}>
                                    <h4>🎯 Set Goals</h4>
                                    <p>Aim for daily practice. Even 5 minutes is beneficial when done consistently.</p>
                                </div>
                            </div>

                            <h3 className={styles.subsectionTitle}>During Your Session</h3>
                            <ul className={styles.sessionTips}>
                                <li><strong>Don't force the breath</strong> - Let it flow naturally within the guided rhythm</li>
                                <li><strong>Focus on the visuals</strong> - Use the particle movements as an anchor for attention</li>
                                <li><strong>Be patient with yourself</strong> - Mind wandering is normal; gently return focus</li>
                                <li><strong>Breathe through your nose</strong> - Unless the pattern specifies otherwise</li>
                                <li><strong>Relax your body</strong> - Release tension in shoulders, jaw, and face</li>
                                <li><strong>Close eyes if preferred</strong> - Some find it easier to focus with eyes closed</li>
                            </ul>

                            <h3 className={styles.subsectionTitle}>For Parents & Teachers</h3>
                            <div className={styles.parentTips}>
                                <div className={styles.parentTip}>
                                    <h4>Make it Fun</h4>
                                    <p>Let children choose their favorite colors and shapes. Use the hand gestures to make it interactive.</p>
                                </div>
                                <div className={styles.parentTip}>
                                    <h4>Practice Together</h4>
                                    <p>Do sessions alongside children. They learn best by example.</p>
                                </div>
                                <div className={styles.parentTip}>
                                    <h4>Celebrate Progress</h4>
                                    <p>Acknowledge completed sessions. Create a reward system for consistency.</p>
                                </div>
                                <div className={styles.parentTip}>
                                    <h4>Use as a Tool</h4>
                                    <p>Before homework, tests, or bedtime. Help children associate it with calm and focus.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section id="faq" className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <span className="material-icons">help</span>
                            Frequently Asked Questions
                        </h2>
                        <div className={styles.card}>
                            <div className={styles.faqList}>
                                <div className={styles.faqItem}>
                                    <h4>Do I need a webcam to use this app?</h4>
                                    <p>
                                        No! The webcam is optional and only used for hand gesture controls. All meditation
                                        features work perfectly without a camera. The breathing guide and particle animations
                                        function independently.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>What age is appropriate for children?</h4>
                                    <p>
                                        The app is designed for children ages 6 and up. Younger children may enjoy watching
                                        the particles, but the breathing exercises are most effective for school-age children
                                        who can follow instructions.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>How long should I practice each day?</h4>
                                    <p>
                                        Start with 5 minutes daily and gradually increase. Consistency is more important than
                                        duration. Even 5 minutes of daily practice provides significant benefits.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>Can I customize the breathing patterns?</h4>
                                    <p>
                                        Currently, the app offers 5 preset patterns designed by experts. Future updates may
                                        include custom pattern creation. For now, try different presets to find what works best.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>What if I can't keep up with the breathing pace?</h4>
                                    <p>
                                        That's completely normal! Start with "Children's Focus" (4-4-4-4) which has a gentle
                                        pace. Never force your breath - if a pattern feels uncomfortable, try a different preset
                                        or take breaks as needed.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>Does this work on mobile devices?</h4>
                                    <p>
                                        Yes! The app is fully responsive and works on smartphones and tablets. Hand tracking
                                        works best on desktop, but all meditation features function perfectly on mobile.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>Can I use this for sleep?</h4>
                                    <p>
                                        Absolutely! Try "Yoga Breathing" (4-7-8) or "Calm Ocean" before bed. The 4-7-8 pattern
                                        is specifically known to promote sleep. Practice lying down in bed.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>What browsers are supported?</h4>
                                    <p>
                                        Chrome, Firefox, Edge, and Safari (version 14+). For best performance, use the latest
                                        version of your browser. Hand tracking requires WebRTC support.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>Is my camera data stored or shared?</h4>
                                    <p>
                                        No! All hand tracking happens locally in your browser. No video or images are ever
                                        uploaded, stored, or shared. Your privacy is completely protected.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>Can I record my sessions?</h4>
                                    <p>
                                        Yes! Use the REC button to record the particle visualization. Recordings are saved
                                        locally to your device. Great for sharing your practice or creating meditation videos.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>What is the countdown timer for?</h4>
                                    <p>
                                        The countdown timer shows remaining seconds for each breath phase (e.g., 4s → 3s → 2s → 1s).
                                        This helps you know exactly when to transition to the next phase, making it easier to follow
                                        the breathing pattern without guessing. It's especially helpful for beginners and children.
                                    </p>
                                </div>

                                <div className={styles.faqItem}>
                                    <h4>What is the OM symbol shape?</h4>
                                    <p>
                                        The OM (ॐ) symbol is a sacred meditation symbol used in yoga and Hindu/Buddhist practices.
                                        When selected, particles form the OM symbol, creating a powerful visual for traditional
                                        meditation and mantra practice. Perfect for yoga practitioners and spiritual meditation.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Call to Action */}
                    <section className={styles.ctaSection}>
                        <div className={styles.ctaCard}>
                            <h2>Ready to Begin Your Practice?</h2>
                            <p>Start your journey to better focus, calm, and mindfulness today.</p>
                            <Link href="/" className={styles.ctaButton}>
                                <span className="material-icons">self_improvement</span>
                                Start Meditating Now
                            </Link>
                        </div>
                    </section>
                </main>
            </div>

            {/* Footer */}
            <footer className={styles.footer}>
                <p>Made with 💚 for mindfulness and wellness</p>
                <p>© 2024 Aether Focus | <a href="mailto:tkarthikeyan@gmail.com">tkarthikeyan@gmail.com</a></p>
            </footer>
        </div>
    );
}
