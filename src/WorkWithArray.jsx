import { useState } from "react";

function WorkWithArray() {
const [trips, setTrips] = useState(["Zanzibar", "Qatar", "Lebanon", "Cairo"])

const listedTrips = trips.map((trip, index) => {
    return (
        <li key={index}>
            {trip}
        </li>
    )
}) 
function addTrip() {
    setTrips([...trips, "Kenya"])
}
    return(
        <>
        <ul>
            {listedTrips}
        </ul>
        <button onClick={addTrip}>
            Add Trip
        </button>
        </>
    );
}

export default WorkWithArray;