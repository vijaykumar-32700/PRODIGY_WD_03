const apiKey="2efbbb32828ea2a4fcb9c6418be11112";

async function getWeather(){

    const cityName=document.getElementById("cityInput").value.trim();

    if (cityName === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        console.log("API Response:",data);

        if(!response.ok){
            throw new Error(data.message || "Something went wrong");
        }

        document.getElementById("city").textContent=
            `City: ${data.name}`;

        document.getElementById("temperature").textContent=
            `Temperature: ${data.main.temp} °C`;

        document.getElementById("condition").textContent=
            `Condition: ${data.weather[0].main}`;

        document.getElementById("humidity").textContent=
            `Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").textContent=
            `Wind Speed: ${data.wind.speed} m/s`;

    }catch(error){

        console.error("Error:", error);

        document.getElementById("city").textContent="";
        document.getElementById("temperature").textContent="";
        document.getElementById("condition").textContent = "";
        document.getElementById("humidity").textContent="";
        document.getElementById("wind").textContent="";

        alert(error.message);
    }
}