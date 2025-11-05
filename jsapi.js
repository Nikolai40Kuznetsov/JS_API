const url = "https://gist.githubusercontent.com/Miserlou/c5cd8364bf9b2420bb29/raw/2bf258763cdddd704f8ffd3ea9a3e81d25e2c6f6/cities.json"
let input = document.getElementById("input")
let cities = document.getElementById("container-city")
const clear = document.getElementById("clear")
const show = document.getElementById("show")
const sort = document.getElementById("sort")
let array = []
let cities_data = []

fetch(url)
.then (response => response.json())
.then(data => {
    cities_data.push(...data)
    return cities_data
})
.catch (error => error)

input.addEventListener("input", function(){
    let input_2 = this.value
    for (let i = 0; i < cities_data.length; ++i) {
        if (cities_data[i].city.startsWith(input_2)) {
            array.push(cities_data[i])
        }
    }
    cities.innerHTML = array.map(item => `<p>${item.rank}, ${item.city}, ${item.state}, ${Number(item.population) / 1000000} ${(Number(item.population) % 1000000 - Number(item.population) % 1000) /1000} ${Number(item.population) % 1000}</p>`).join("")
})

clear.addEventListener("click", function() {
    cities.innerHTML = ''
})

show.addEventListener("click", function() {
    if (show.innerHTML == "Show") {
        cities.innerHTML = array.map(item => `<p>${item.rank}, ${item.city}, ${item.state}, ${Number(item.population) / 1000000} ${(Number(item.population) % 1000000 - Number(item.population) % 1000) /1000} ${Number(item.population) % 1000}</p>`).join("")
        show.innerHTML = "Hide"
    }
    else {
        cities.innerHTML = ''
        show.innerHTML = "Show"
    }
})

sort.addEventListener("click", function() {
    if (sort.innerHTML == "Sort min") {
        cities_data.sort((a, b) => Number(a.item.population) - Number(b.item.population))
        sort.innerHTML == "Sort max"
    }
    else {
        cities_data.sort((a, b) => Number(b.item.population) - Number(a.item.population))
        sort.innerHTML == "Sort min"
    }
})

