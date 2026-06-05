# SATELLITE-TRACKING

# 🛰️ Real-Time ISS Tracker

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![API](https://img.shields.io/badge/API-Integration-brightgreen?style=for-the-badge)

## 📌 Overview
The **Real-Time ISS Tracker** is a dynamic web application that fetches and visualizes the live telemetry data of the International Space Station (ISS). By integrating third-party APIs with a custom frontend, this project plots the station's exact positional coordinates (latitude and longitude) on a map in real-time, updating continuously without requiring page refreshes.

## ✨ Features
- **Live Telemetry Tracking:** Fetches real-time latitude, longitude, and velocity data of the ISS.
- **Dynamic Map Rendering:** Translates raw API coordinates into a visual marker on an interactive map.
- **Asynchronous Data Handling:** Utilizes modern JavaScript (`fetch`, async/await) to poll the API efficiently without blocking the main UI thread.
- **Responsive UI:** Clean, mobile-friendly interface designed with HTML and CSS.

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **APIs Used:** - [ISS Location API](https://wheretheiss.at/w/developer) *(Replace link if you used a different one)*
  - Mapping API (e.g., Leaflet.js / OpenStreetMap) *(Update if you used Google Maps or Mapbox)*

## 🚀 Getting Started

### Prerequisites
All you need is a modern web browser. No complex build tools are required.

### Installation & Execution
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Your-GitHub-Username/iss-tracker.git](https://github.com/Your-GitHub-Username/iss-tracker.git)
