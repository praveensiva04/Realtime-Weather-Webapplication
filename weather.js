const apikey = "54c9a2ea0d321b2e424fda76d5435a8b"; 

// const city = document.querySelector(".search input").value;
const searchBox = document.querySelector('.search input');
const searchBtn = document.querySelector('.search button');
const Weathericon = document.querySelector('.weather-icon')
const apiurl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
async function checkWeather(city){
        
        console.log(city);
        const response = await fetch(apiurl + city + `&appid=${apikey}`);
        var data = await response.json();
        if(response.status == 404){
            document.querySelector('.error').style.display = "block";
            document.querySelector('.weather').style.display = "none";
            return;
            
        }
        else {
            console.log(data);
            document.querySelector(".city").innerHTML = data.name.toUpperCase();
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector('.humidity').innerHTML = data.main.humidity + '%';
            document.querySelector('.wind').innerHTML = data.wind.speed + ' km/h';

            if(data.weather[0].main == 'Clouds'){
                Weathericon.src = 'assets/clouds.png';
            }
            else if (data.weather[0].main == 'clear') {
                Weathericon.src = 'assets/clear.png';
            }
            else if (data.weather[0].main == 'Rain') {
                Weathericon.src = 'assets/rain.png';
            }
            else if (data.weather[0].main == 'Dizzle') {
                Weathericon.src = 'assets/dizzle.png';
            }
            else if (data.weather[0].main == 'Mist') {
                Weathericon.src = 'assets/mist.png';
            }
        }
        document.querySelector('.weather').style.display = 'block';
        document.querySelector('.error').style.display = 'none';
    }
    searchBtn.addEventListener("click", ()=>{
        checkWeather(searchBox.value);
    })
