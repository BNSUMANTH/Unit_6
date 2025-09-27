import React from "react";

const WeatherDisplay= React.memo(({data,loading,error})=>{
    if(loading) return <p>Loading...</p>
    if(error) return <p>Error:{error}</p>
    if(!data) return <p>No data yet Search for city</p>

    const {name,main,weather}=data;

    return (
        <div>
            <h2>{name}</h2>
            <p>{main.temp}°C</p>
            <img src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
            alt={weather[0].description}/>
        </div>
    );
});

export default WeatherDisplay;