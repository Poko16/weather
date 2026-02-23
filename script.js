const url = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=59.4370&lon=24.7536";

fetch(url, {
    headers: {
        "User-Agent": "student-weather-app"
    }
})
.then(response => response.json())
.then(data => {
    const timeseries = data.properties.timeseries;
    const output = document.getElementById("output");
    output.textContent = "";

    // Берём только первые 5 записей (5 ближайших часов)
    timeseries.slice(0, 5).forEach(entry => {
        const time = entry.time;
        const temp = entry.data.instant.details.air_temperature;
        output.textContent += `${time} ${temp}C\n`;
    });
})
.catch(error => {
    console.error("Error fetching weather:", error);
    document.getElementById("output").textContent = "Ошибка при загрузке данных.";
});