import { useState } from 'react'
import { useRef } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [weather, setWeather] = useState({
          locationName: '',
          currentTemp: '',
          tempMax: '',
          tempMin: '',
        })
  
  const userInput = useRef(null);


  return (
    <div className='bg-[#242424] min-h-screen text-white text-xl font-bold text-center'>
      <Header />
      <div className='flex p-4 justify-center items-center gap-2'>
        <input ref={userInput}
        type='text'
        className='rounded-full bg-white p-1 shadow-md text-sm h-9 w-100 text-black focus:outline-0'>
        </input>
        <button
        onClick={getWeather}
        className='bg-[#E97412] hover:bg-[#f1ab70] rounded-full text-sm p-2 shadow-md active:bg-white'>Search
        </button>
      </div>
      {weather.locationName && <WeatherCard />}
    </div>
  )

  function WeatherCard() {
  return(
    <div className='text-center flex flex-col items-center justify-center pt-10'>
      <div className='p-2 bg-neutral-700 rounded-md'>
        <div className='flex w-60 place-content-between p-2'>
          <h4>Location:</h4>
          <p>{weather.locationName}</p>
        </div>
        <div className='flex w-60 place-content-between p-2'>
          <h4>Temp:</h4>
          <p>{weather.currentTemp}</p>
        </div>
        <div className='flex flex-row w-60 place-content-between p-2 pt-10'>
          <div className='flex flex-col text-blue-500'>
            <h4>Low</h4>
            <p>{weather.tempMin}</p>
          </div>
          <div className='flex flex-col text-orange-600'>
            <h4>High</h4>
            <p>{weather.tempMax}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

async function getWeather() {
  try{
        const location = userInput.current.value;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location},uk&units=metric&APPID=837fdf4a1058954e0a74705a4cedd8a1`);

        if(!response.ok){
            throw new Error('Could not fetch resource');
        }

        const data = await response.json();
        console.log(data);

        setWeather ({
          locationName: data.name,
          currentTemp: Math.floor(data.main.temp) + '°C',
          tempMax: Math.floor(data.main.temp_max) +'°C',
          tempMin: Math.floor(data.main.temp_min) + '°C',
        });

    }
    catch(error){
        console.error(error);
    }

}
}

function Header() {
  return (
    <div>
      <h1 className='pt-50 text-7xl'>Weather Website</h1>
      <h3 className='text-3xl'>Upgraded with React!</h3>
    </div>
  )
}

export default App