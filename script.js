document.getElementById("getWeatherBtn").addEventListener("click", function () {

  const city = document.getElementById("cityInput").value.trim();

  const resultDiv = document.getElementById("weatherResult");

  if (city === "") {

    resultDiv.innerHTML = "❌ Please enter a city name.";

    return;

  }

  const apiKey = "YOUR_API_KEY"; // Replace with your real API key

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(apiUrl)

    .then(response => {

      if (!response.ok) {

        throw new Error("City not found");

      }

      return response.json();

    })

    .then(data => {

      const temp = data.main.temp;

      const condition = data.weather[0].description;

      const humidity = data.main.humidity;

      const wind = data.wind.speed;

      resultDiv.innerHTML = `

        <h3>📍 ${city}</h3>

        <p>🌡️ Temperature: ${temp} °C</p>

        <p>🌤️ Condition: ${condition}</p>

        <p>💧 Humidity: ${humidity}%</p>

        <p>🌬️ Wind: ${wind} m/s</p>

      `;

    })

    .catch(error => {

      resultDiv.innerHTML = `❌ ${error.message}`;

    });

});