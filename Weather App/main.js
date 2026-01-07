// API Key and URL
const api = {
	key: "2c8117d9e52a416278c70bab802b86dd",
	base: "https://api.openweathermap.org/data/2.5/",
};

//searchBox variable
const searchBox = document.querySelector(".search-box");
searchBox.addEventListener("keypress", setQuery);

//Execute query
function setQuery(evt) {
	if (evt.keyCode == 13) {
		getResults(searchBox.value);
	}
}

//Retrieve query results
function getResults(query) {
	fetch(`${api.base}weather?q=${query}&units=imperial&appid=${api.key}`)
		.then((weather) => {
			return weather.json();
		})
		.then(displayResults);
}

//Display results to screen
function displayResults(weather) {
	console.log(weather);

	let city = document.querySelector(`.location .city`);
	city.innerText = `${weather.name}, ${weather.sys.country}`;

	let now = new Date();
	let date = document.querySelector(`.location .date`);
	date.innerText = dateBuilder(now);

	let temp = document.querySelector(`.current .temp`);
	temp.innerHTML = `${Math.round(weather.main.temp)}<span>&deg; F</span>`;

	let weather_el = document.querySelector(`.current .weather`);
	weather_el.innerText = weather.weather[0].main;

	let hilow = document.querySelector(`.hi-low`);
	hilow.innerHTML = `${Math.round(weather.main.temp_min)}&deg; F / ${Math.round(
		weather.main.temp_max,
	)}&deg; F`;
}

//Make date human readable
function dateBuilder(d) {
	let months = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];
	let days = [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
	];

	let day = days[d.getDay()];
	let date = d.getDate();
	let month = months[d.getMonth()];
	let year = d.getFullYear();

	return `${day}, ${date}, ${month} ,${year}`;
}
