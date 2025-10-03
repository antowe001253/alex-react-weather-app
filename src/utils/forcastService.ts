
interface GridsData {
    gridX: number;
    gridY: number;
    office: string;
}

//function to extract lat and long from weather api 
export async function fetchGridsData(latitude:string,longitude:string):Promise<GridsData>  {
    if(!latitude || !longitude){
        alert("Please provide valid latitude and longitude");
        throw new Error("Invalid latitude or longitude");
    }
    
    const res = await fetch(`https://api.weather.gov/points/${latitude},${longitude}`, {
        headers: {
            'User-Agent': 'Alex App'
        }
    });

    if (!res.ok) {
        alert("Error fetching data");
        throw new Error("Failed to fetch grid data");
    }

    const data = await res.json();

    const gridX = data.properties.gridX;
    const gridY = data.properties.gridY;
    const office = data.properties.cwa;

    if (!gridX || !gridY || !office) {
        alert("Error fetching data");
        throw new Error("Missing required grid data");
    }
    return { gridX, gridY, office };
}

// function to fetch forcast data from weather api
export async function fetchForcast(office:string,gridX:number, gridY:number) { 
    const forcastData = await fetch(`https://api.weather.gov/gridpoints/${office}/${gridX},${gridY}/forecast`, {
        headers: {
            'User-Agent': 'Alex App'
        }
    });
    if (!forcastData.ok) {
        alert("Error fetching data");
        return;
    }
    const res2 = await forcastData.json();

    return res2;
}


export function getMaxDate() {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toISOString().split("T")[0];
}