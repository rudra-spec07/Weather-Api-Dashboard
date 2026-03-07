const API_KEY = "6a38f335b2791849126dddf295d697e0"



export async function getWeather(city){

try{

const res = await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

)

if(!res.ok){

throw new Error("City not found")

}

const data = await res.json()

return{

name:data.name,

country:data.sys.country,

temp:Math.round(data.main.temp),

humidity:data.main.humidity,

condition:data.weather[0].main,

wind:data.wind.speed,

icon:data.weather[0].icon

}

}

catch(err){

return{error:err.message}

}

}



export async function getForecast(city){

try{

const res = await fetch(

`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`

)

if(!res.ok){

throw new Error("Forecast error")

}

const data = await res.json()

const forecast=data.list

.filter(i=>i.dt_txt.includes("12:00:00"))

.slice(0,5)

.map(day=>({

date:day.dt_txt,

temp:Math.round(day.main.temp),

icon:day.weather[0].icon

}))

return forecast

}

catch(err){

return{error:err.message}

}

}
