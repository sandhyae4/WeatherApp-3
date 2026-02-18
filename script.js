function getWeather() {
    const city = document.getElementById("city").value
    const key = "e68c0b9f01c34d73b22150026261702"
    const url = `https://api.weatherapi.com/v1/current.json?key=${key}&q=${city}&aqi=no`

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const box = document.getElementById("weatherData")
            if (data.error) {
                box.innerHTML = `<span>City not found</span>`
            } else {
                box.innerHTML = `
                    <h3>${data.location.name}</h3>
                    <span>${data.current.condition.text}</span>
                    <span>🌡 ${data.current.temp_c} °C</span>
                    <span>💧 ${data.current.humidity}% Humidity</span>
                    <span>💨 ${data.current.wind_kph} km/h Wind</span>
                `
            }
            box.classList.add("show")
        })
}
