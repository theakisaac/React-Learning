import { useState, useEffect } from "react";

function LearningUseEffect(){
const [destination, setDestination] = useState("Rwanda");
const [count, setCount] = useState(0);
const [message, setMessage] = useState("Please wait while we process your booking...")
const [trips, setTrips] = useState([]);

// useEffect(() => {

//     fetch("https://jsonplaceholder.typicode.com/posts")
//     .then((response) => response.json())
//     .then((data) => setTrips(data))

// }, []);


useEffect(() => {
    const timer = setTimeout(() => {
        alert("Booking processed successfully!")
    }, 3000);

    return () => {
        clearTimeout(timer)
    }
}, []);


useEffect(() => {
    document.title = destination
}, [destination]);


const mappedTrips = trips.map((trip) => {
    return (
        <li key={trip.id}>
            {trip.title}
        </li>
    )
})
    return (
        <>

<ul>
    {mappedTrips}
</ul>
        <h1>{message}</h1>
        <h1>
            {destination}
        </h1>

        <button onClick={() => setDestination("Maldives")}>Choose Maldives</button>
        <div>
            <button onClick={() => setDestination("Singapore")}>Choose Singapore</button>
        </div>

        <h1>{count}</h1>
        <button onClick={() => setCount(count + 3)}>Increase Count</button>
        
        </>
    )
}

export default LearningUseEffect;