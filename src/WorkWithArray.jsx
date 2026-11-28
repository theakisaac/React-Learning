import { useState } from "react";

function WorkWithArray() {

    const trips = ["Niger", "Benin", "Nigeria", "Ghana", "Togo", "Ivory Coast", "Senegal"]
   const [searchText, setSearchText] = useState("");
   function handleSearch(event) {
    setSearchText(event.target.value);
   }

   const filteredTrips = trips.filter((trip) => trip.toLowerCase().includes(searchText.toLowerCase()))
   const listedTrips = filteredTrips.map((trip, index) => {
    return (
        <li key={index}>{trip}</li>
    )
   });

   return (
    <>
<input onChange={handleSearch} type="text" value={searchText} placeholder="Search Destination" />
{listedTrips.length > 0 ?
<ul>{listedTrips}</ul> :
<p>Sorry, No Match!</p>

}

    </>
   )


}

export default WorkWithArray;
