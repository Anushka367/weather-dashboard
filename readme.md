# 🌦️ Weather Dashboard Application

A modern, colorful, and responsive Weather Dashboard web application built using Advanced JavaScript concepts and REST APIs.  
The application provides real-time weather information and a 5-day forecast with a premium, glassmorphism-based UI.

---

## 📌 Project Overview

The Weather Dashboard Application allows users to:
- Search weather information by city name
- View current weather conditions
- View 5-day weather forecast
- Save user preferences using Local Storage
- Experience a modern, real-world website UI

This project is developed as part of **Week 6: Advanced JavaScript & APIs**.

---

## 🎯 Objectives

- Learn and implement asynchronous JavaScript using async/await
- Work with REST APIs and JSON data
- Understand Local Storage for data persistence
- Build a clean, modular, and maintainable codebase
- Design a visually appealing and responsive user interface

---

## 🚀 Features

- 🌍 Real-time weather data
- 📅 5-day weather forecast
- 🔍 City search with debouncing
- 💾 Default city saved using Local Storage
- 🎨 Premium UI with glassmorphism and gradients
- ⚠️ Error handling for invalid city names
- 📱 Fully responsive design

---

## 🛠️ Tech Stack Used

- **HTML5** – Structure
- **CSS3** – Styling, animations, and responsiveness
- **JavaScript (ES6+)** – Logic, async/await, modules
- **OpenWeatherMap API** – Weather data
- **GitHub Pages** – Deployment

---

## 📂 Project Structure

weather-dashboard/
│
├── index.html
├── css/
│ └── styles.css
├── js/
│ ├── app.js
│ ├── api.js
│ └── storage.js
├── screenshots/
└── README.md


---

## ⚙️ Setup Instructions

1. Clone or download the repository
2. Open the project folder in VS Code
3. Add your OpenWeatherMap API key in `js/api.js`
4. Open `index.html` using Live Server
5. Start searching for cities 🌍

---

## 🔑 API Integration

**API Used:** OpenWeatherMap API

### Endpoints:
- Current Weather:
https://api.openweathermap.org/data/2.5/weather


- 5-Day Forecast:
https://api.openweathermap.org/data/2.5/forecast


Data is fetched using `fetch()` with async/await and processed in JSON format.

---

## 💾 Local Storage Usage

Local Storage is used to save the user's last searched city so that the application loads it automatically on the next visit.

---

## 🧪 Error Handling

- Invalid city name
- Network/API errors
- User-friendly error messages displayed on UI

---

## 📸 Screenshots

Screenshots of the application are available in the `screenshots` folder.

---

## 🌐 Live Demo

The project is deployed using **GitHub Pages**.  
Live URL: *(Add your GitHub Pages link here)*

---

## 📚 Learning Outcomes

- Practical understanding of APIs
- Improved JavaScript asynchronous programming
- Real-world frontend project experience
- Clean and modular code organization
- UI/UX design principles

---

## 👩‍💻 Author

**Anushka Vaishya**  
B.Tech CSE Student  

---

## ⭐ Acknowledgements

- OpenWeatherMap API
- Online JavaScript documentation and tutorials