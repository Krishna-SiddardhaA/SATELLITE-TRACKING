/*
1) Initilaize map and set its view (latitude, Longitude, and Zoom)
[20.0, 0.0] centers the map near the equator
2 is a zoomed out world view
*/
    const map = L.map('map').setView([20,0],2);

/*
2) Add a 'Tile Layer'(this is the actual image 0f the map)
*/

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

console.log("Map intialized sucessfully!");

//staellite icon
const issIcon = L.icon({
    iconUrl: 'iss.png',
    iconSize: [50,32],
    iconAnchor: [25, 16]
})

/**
 * 3) Create a marker and add it to the map.
 * lets start by placing it at [0,0] (it means equator)
 */


    const marker = L.marker([0, 0], {icon: issIcon}).addTo(map);

/*
 4) Add a popup so we know what it is
*/

    marker.bindPopup("ISS current Location").openPopup();


/*
 url for ths ISS API 
*/
    const api_url = 'https://api.wheretheiss.at/v1/satellites/25544';
    
    async function getISS(){
        // 1. Fetch the data from the API
        const response = await fetch(api_url);

        // 2. Convert the data into a format JS understands (JSON)
        const data = await response.json();

        //3. 'Destructure' the data to get just what we need
        const {
            latitude, longitude
        } = data;

        // 4. Update your marker and map
        marker.setLatLng([latitude,longitude]);
        map.setView([latitude,longitude], map.getZoom());
       //keep the camera on the satellites

       console.log("ISS Coordinates:", latitude, longitude);
    
    }

    getISS();

    //This tells the broswer to run the getISS function every 1000 milliseconds
    setInterval(getISS, 1000);

