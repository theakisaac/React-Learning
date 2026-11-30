import { useState, useEffect } from "react";

function LearningUseEffect(){
const [destination, setDestination] = useState("Rwanda");
const [count, setCount] = useState(0)


useEffect(() => {
    console.log(destination)
}, [destination]);

    return (
        <>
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