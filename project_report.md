# Project Report: WhatsApp ISL Communication Platform

## Overview
This project is a sophisticated communication platform designed to bridge the gap between hearing-impaired individuals and the general public. It provides a real-time chat interface modeled after WhatsApp, integrated with advanced Indian Sign Language (ISL) recognition and playback capabilities.

---

## Technical Stack

### Core Technologies
- **Frontend Framework**: **React 19** (Utilizing modern Hooks for state and effect management)
- **Build Tool**: **Vite 8** (High-performance ESM-based development server and bundler)
- **Language**: **JavaScript (ES6+)**

### Artificial Intelligence & Computer Vision
- **TensorFlow.js**: Powering real-time gesture recognition in the browser.
- **MediaPipe Hands**: Used for high-fidelity hand landmark detection and tracking.
- **Custom Gesture Engine**: A rule-based system for translating hand landmarks into ISL signs.

### Styling & UI/UX
- **Tailwind CSS 4**: Modern, utility-first CSS framework for a premium, responsive design.
- **Lucide React & React Icons**: Comprehensive icon libraries for an intuitive user interface.
- **CSS3 Animations**: Used for smooth transitions and interactive micro-animations.

### Utilities & APIs
- **Web Speech API**: Integration for Text-to-Speech (TTS) functionality.
- **MediaStream API**: Handling camera and microphone inputs for gesture and audio recording.

---

## Key Features

### 1. Dual-Role Communication
The application supports two distinct user modes with tailored interfaces:
- **Normal User**: Standard text and audio input, with the ability to "Send as ISL" to translate text into sign language cards.
- **Hearing-Impaired User**: Primary interaction via "Record Gesture," converting signs into text or audio for the recipient.

### 2. Real-Time ISL Gesture Recognition
- Uses the device's camera to track hand movements.
- Translates gestures into text in real-time using TensorFlow.js.
- Supports conversion of recognized gestures into audio (TTS) for seamless communication with non-ISL users.

### 3. Text-to-ISL Playback System
- Automatically translates received text into a sequence of ISL sign cards.
- **Dictionary Support**: Recognizes common words and displays corresponding ISL sign videos/images.
- **Finger-Spelling**: Fallback mechanism to spell out unknown words letter-by-letter using the ISL alphabet.

### 4. Advanced Chat Interface
- **WhatsApp-Style UI**: Familiar dark-mode interface with a contact sidebar and dedicated chat panel.
- **Message Bubbles**: Styled bubbles for text, audio, and ISL content.
- **Dynamic Contact Management**: Users can switch between different contacts and maintain independent chat histories.

### 5. Multi-Modal Messaging
- **Text Messaging**: Standard text-based chat.
- **Voice Messages**: Integrated audio recorder for sending and playing back voice notes.
- **Interactive ISL Cards**: Visual representation of signs that users can interact with.

---

## Architecture Highlights
- **Component-Based Structure**: Modular design with reusable components like `GestureRecorder`, `AudioRecorder`, and `Sidebar`.
- **Centralized State**: Global management of messages and contacts in `App.jsx`.
- **Optimized Performance**: Leveraging Vite's fast HMR and React's efficient rendering for a lag-free experience, even during AI-heavy gesture recognition.
