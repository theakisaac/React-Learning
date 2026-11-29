import { useState, useEffect } from "react";

function LearningUseEffect(){
const [destination, setDestination] = useState("Rwanda");


useEffect(() => {
    document.title = destination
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
        
        </>
    )
}

export default LearningUseEffect;