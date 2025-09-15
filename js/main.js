let countries = [];
let searchInput = document.getElementById('searchInput');

async function getCountries(country) {
    let response = await fetch(`https://api.weatherapi.com/v1/search.json?key=95db257bf1a94c298f8171356251309&q=${country}`);
    let data = await response.json();
    countries = data;
    console.log(data);
    displayWeather();
}

getCountries('cairo');

let today = new Date();

function displayWeather() {
    let box = '';

    for (let i = 0; i < 1; i++) {
        box += `
                        <div class="weather-card col-lg-4">
                            <div class="inner overflow-hidden rounded-start-3">
                                <div class="card-header">
                                    <span>Saturday</span>
                                    <span>${today.getDate()}September</span>
                                </div>

                                <div class="card-body">
                                    <div class="location">
                                        <span>${countries[i].name}</span>
                                    </div>

                                    <div class="degree">
                                        <div class="num">
                                            <span>30.5<sup>o</sup>C</span>
                                        </div>

                                        <div class="img">
                                            <img src="images/imgi_2_113.png" alt="moon">
                                        </div>
                                    </div>
                                </div>

                                <div class="card-footer">
                                    <p><span>Clear</span></p>
                                    <span><i class="fa-solid fa-umbrella"></i>20%</span>
                                    <span><i class="fa-solid fa-wind"></i>18km/h</span>
                                    <span><i class="fa-regular fa-compass"></i>East</span>
                                </div>
                            </div>
                        </div>
                        <div class="weather-card col-lg-4">
                            <div class="inner inner-color">
                                <div class="card-header mid-card-color">
                                    <span class="mx-auto">Sunday</span>
                                </div>

                                <div class="card-body">
                                    <div class="degree">
                                        <div class="img d-flex justify-content-center">
                                            <img src="images/imgi_6_113.png" alt="moon">
                                        </div>

                                        <div class="num d-flex flex-column align-items-center">
                                            <span class="fs-4 lh-base text-white">38.4<sup>o</sup>C</span>
                                            <span class="fs-6 lh-base text-white">24.4<sup>o</sup>C</span>
                                            <span class="text-info fs-6 lh-lg">Sunny</span>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="weather-card col-lg-4">
                            <div class="inner overflow-hidden rounded-end-3">
                                <div class="card-header">
                                    <span class="mx-auto">Monday</span>
                                </div>

                                <div class="card-body">
                                    <div class="degree">
                                        <div class="img d-flex justify-content-center">
                                            <img src="images/imgi_6_113.png" alt="moon">
                                        </div>

                                        <div class="num d-flex flex-column align-items-center">
                                            <span class="fs-4 lh-base">38.4<sup>o</sup>C</span>
                                            <span class="fs-6 lh-base">24.4<sup>o</sup>C</span>
                                            <span class="text-info fs-6 lh-lg">Sunny</span>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
        `
    }

    document.getElementById('weather').innerHTML = box;
}

searchInput.addEventListener('input' , function () {
    getCountries(searchInput.value);
})