import Visualizations from "./shared/Visualizations";
import styles from './Forcast.module.css';
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {fetchForcast, getMaxDate, fetchGridsData} from "../utils/forcastService";
export default function Forcast() {

   // Variables to store the latitude and longitude
   const [temperatureData, setTemperatureData] = useState<number | null>(null);
   const [precipitationData, setPrecipitationData] = useState<number | null>(null);


   const handleOnReset = ()=>{
    setTemperatureData(null);
    setPrecipitationData(null);
   }

//    const { data:gridsData, error } = useQuery({
//     queryKey: ['forcast', coordinates?.latitude, coordinates?.longitude],
//     queryFn: () => fetchGridsData(coordinates!.latitude, coordinates!.latitude),
//     staleTime: 1000 * 60 * 10, // 5 minutes
// });

   // Called when the user submits the form
   async function submitData(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const latitude = formData.get("latitude")?.toString();
    const longitude = formData.get("longitude")?.toString();

    const date = formData.get("date")?.toString();
    const time = formData.get("time")?.toString();

    if (!latitude || !longitude || !date || !time) {
        alert("Please fill all the fields");
        return;
    }

    const gridsData = await fetchGridsData(latitude, longitude);

    if (!gridsData) {
        alert("Error fetching data");
        return;
    }

    const res2 = await fetchForcast(gridsData.office, gridsData.gridX, gridsData.gridY);
    if (!res2) {
        alert("Error fetching data");
        return;
    }

    const periodsData = res2.properties.periods;
    const selectedPeriod = periodsData.find((period: any) => {
        const startData = new Date(period.startTime);
        const endData = new Date(period.endTime);
        const selectedDate = new Date(date + "T" + (time === "day" ? "12:00:00" : "00:00:00"));
        return (
            selectedDate >= startData 
            && selectedDate <= endData 
            && period.isDaytime.toString() 
            === (time === 'day' ? 'true' : 'false')
            )

    });

    if (!selectedPeriod) {
        alert("No forecast data available for the selected date and time.");
        return;
    }

    setTemperatureData(selectedPeriod.temperature);
    setPrecipitationData(selectedPeriod.probabilityOfPrecipitation.value);
    return;
   }

  return <>
    <form onSubmit={submitData}>
        <div>
            <label htmlFor="latitude">Latitude:</label>
            <input 
                type="number" 
                step={0.000001}
                id="latitude" 
                name="latitude" 
                required />
        </div>

        <div>
            <label htmlFor="longitude">Longitude:</label>
            <input 
                type="number" 
                step={0.000001}
                id="longitude" 
                name="longitude" 
                required />
        </div>

        <div>
            <label htmlFor="date">Date:</label>
            <input 
                type="date" 
                id="date" 
                name="date" 
                max={getMaxDate()}   
                min={new Date().toISOString().split("T")[0]} 
                required />
        </div>

        <div>
            <label htmlFor="time">Time:</label>
            <select id="time" name="time" required>
                <option value="day">Day</option>
                <option value="night">Night</option>
            </select>
        </div>

        <button className={styles.primary} type="submit">Get Forecast</button>
        <button className={styles.secondary} type="reset" onClick={handleOnReset}>Reset</button>
    </form>

    { 
        temperatureData && precipitationData &&
         <Visualizations temperatureData={temperatureData} precipitationData={precipitationData} /> 
    }
  </>;
}
