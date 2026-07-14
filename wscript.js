// JavaScript source code
const apiKey = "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";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

async function getWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    if(response.status == 404){
        document.getElementById("error").innerHTML="City not found!";
        return;
    }

    const data = await response.json();

    document.getElementById("error").innerHTML="";

    document.getElementById("cityName").innerHTML=data.name;

    document.getElementById("temperature").innerHTML=
    Math.round(data.main.temp)+"°C";

    document.getElementById("description").innerHTML=
    data.weather[0].description;

    document.getElementById("humidity").innerHTML=
    data.main.humidity+"%";

    document.getElementById("wind").innerHTML=
    data.wind.speed+" km/h";

    document.getElementById("weatherIcon").src=
    "https://openweathermap.org/img/wn/"+data.weather[0].icon+"@2x.png";
}

searchBtn.addEventListener("click",function(){

    if(cityInput.value==""){
        alert("Please enter a city name.");
        return;
    }

    getWeather(cityInput.value);

});

cityInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){
        getWeather(cityInput.value);
    }

});