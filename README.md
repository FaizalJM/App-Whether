# ☁️ Cloudly — Weather App

A clean, responsive weather application built with **HTML, CSS and Vanilla JavaScript**. Search for any city to view its current weather conditions and a 5-day forecast.

\<p align="center">   \<img src="screenshots/cloudly-preview\.png" alt="Cloudly weather app screenshot" width="850"> \</p>

\<p align="center">
&#x20; \<a href="[https://github.com/FaizalJM](https://github.com/FaizalJM)">GitHub Profile\</a>
&#x20; ·
&#x20; \<a href="ADD_YOUR_LIVE_DEMO_URL_HERE">Live Demo\</a>
\</p>

##  Features

- Search for weather by city name.
- View current temperature, weather description, feels-like temperature, humidity and wind speed.
- View a 5-day forecast with weather icons and daily temperatures.
- Loading spinner while weather data is being fetched.
- Helpful error messages for unknown cities and connection problems.
- Save the last search using `localStorage`.
- Responsive layout for desktop and mobile.
- Glassmorphism styling and entrance animations.

##  Built With

- **HTML5** — application structure.
- **CSS3** — Flexbox, Grid, keyframe animations and `backdrop-filter`.
- **JavaScript (ES6+)** — DOM manipulation, `fetch`, `async/await` and error handling.
- **OpenWeatherMap API** — current weather and forecast data.

## ⚙️ How It Works

1. The user enters a city name and selects **Search**.
2. The app requests current conditions from the `/weather` endpoint.
3. It requests forecast data from the `/forecast` endpoint.
4. The forecast API returns data in 3-hour intervals. The app selects the 12:00 entry for each day to create the daily forecast cards.
5. Weather information is displayed dynamically and saved in `localStorage`.
6. When the app is opened again, it restores the last saved search.

##  Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/FaizalJM/cloudly.git
cd cloudly
```

### 2. Get an API Key

Create a free API key at [OpenWeatherMap](https://openweathermap.org/api).

New API keys may take some time to become active.

### 3. Configure your API Key

Create your local `api.js` file from the example:

**Windows**

```bash
copy api.example.js api.js
```

**macOS / Linux**

```bash
cp api.example.js api.js
```

Open `api.js` and add your API key:

```js
const API_KEY = "YOUR_API_KEY";
```

### 4. Run the Application

Open `index.html` in your browser or use the Live Server extension in Visual Studio Code.

## 📁 Project Structure

```text
cloudly/
│
├── index.html
├── style.css
├── script.js
├── api.example.js
├── .gitignore
├── README.md
│
└── screenshots/
    └── cloudly-preview.png
```

## API Key & Security

- The real `api.js` file is excluded from Git using `.gitignore`.
- Only `api.example.js`, containing a placeholder, is included in the repository.
- **Important:** Since this is a front-end application, the API key can still be accessed through browser developer tools.
- For stronger protection, API requests should be handled through a backend.

## What I Learned

- Consuming REST APIs using `fetch` and `async/await`.
- Working with nested JSON objects and filtering arrays.
- Handling errors with `try/catch` and checking API response codes.
- Saving and restoring data with `localStorage`.
- Using `.gitignore` to keep local configuration files out of a repository.
- Building responsive layouts and CSS animations without a framework.

##  Future Improvements

- [ ] Search using the device's current location (Geolocation API).
- [ ] Switch between Celsius and Fahrenheit.
- [ ] Add an hourly forecast.
- [ ] Move API requests to a backend to protect API credentials.

## Author

**Faizal Jamal**

[GitHub — FaizalJM](https://github.com/FaizalJM)

---

*Built with passion for learning and improving Web Development skills.*
