import { useState } from "react";

function WorkWithArray() {
const travelPackages = [
        {id: 1, destination: "Qatar",  continent: "Middle East/Asia", travelAgency: "Wayfare Travels", price: 3000000},
        {id: 2, destination: "Lebanon",  continent: "Asia", travelAgency: "Travel with BWW", price: 3000000 },
        {id: 3, destination: "Ghana",  continent: "West Africa", travelAgency: "Travelwings Travels", price: 4000000},
        {id: 4, destination: "Rwanda",  continent: "East Africa", travelAgency: "Wayfare Travels", price: 6000000},
        {id: 5, destination: "Zambia",  continent: "Southern Africa", travelAgency: "Travel with BWW", price: 3200000},
        {id: 6, destination: "Qatar",  continent: "Middle East/Asia", travelAgency: "Travel with BWW", price: 3700000},
        {id: 7, destination: "South Africa",  continent: "Southern Africa", travelAgency: "Wayfare Travels", price: 4000000},
        {id: 8, destination: "Rwanda",  continent: "East Africa", travelAgency: "Travelwings Travels", price: 1000000},
        {id: 9, destination: "Tanzania", continent: "East Africa", travelAgency: "Wayfare Travels", price: 3400000},
        {id: 10, destination: "Qatar", continent: "Middle East/Asia", travelAgency: "Travelwings Travels", price: 2000000},
        {id: 11, destination: "Tanzania",  continent: "East Africa", travelAgency: "Travel with BWW", price: 5200000},
          {id: 12, destination: "Tanzania",  continent: "East Africa", travelAgency: "Travel with BWW", price: 5400000}

    ]

    const [destination, setDestination] = useState("All");
    const [continent, setContinent] = useState("All");
    const [maxPrice, setMaxPrice] = useState(7000000);
    const [travelAgency, setTravelAgency] = useState("All");
    const [sortTravel, setSortTravel] = useState("cheapest");
    const [filteredTravel, setFilteredTravel] = useState(false);
    const [searchTravel, setSearchTravel] = useState("");

    const searchTerm = searchTravel.trim().toLowerCase();
    const normalizedSearch = searchTerm.replace(/[₦,#\s]/g, "");
    const hasSearch = searchTerm !== "";


    const searchDestinations = travelPackages.filter((travelPackage) => {
        return (
            travelPackage.destination.toLowerCase().includes(searchTerm) ||
            travelPackage.continent.toLowerCase().includes(searchTerm) ||
            travelPackage.travelAgency.toLowerCase().includes(searchTerm) ||
            String(travelPackage.price).includes(normalizedSearch)



        )
    });

    const filteredTravels = travelPackages.filter((travelPackage) => {
        return (
            (destination === "All" || travelPackage.destination === destination) &&
              (continent === "All" || travelPackage.continent === continent) &&
              travelPackage.price <= maxPrice &&
              (travelAgency === "All" || travelPackage.travelAgency === travelAgency)
        )
    });

    const activeTravel = hasSearch ? searchDestinations : filteredTravels;

    const sortedTravels = [...activeTravel].sort((a, b) => {
        return (
            sortTravel === "cheapest" ?
            a.price - b.price :
            b.price - a.price
        )
    });

    const visibleTravel = hasSearch || filteredTravel ? sortedTravels : sortedTravels.slice(0, 4);

    const displayTravels = visibleTravel.map((travelPackage) => {
        return (
            <li key={travelPackage.id}>
                {travelPackage.travelAgency} - {travelPackage.destination} - {travelPackage.continent} - #{travelPackage.price.toLocaleString("en-NG")}
            </li>
        )
    });

    function handleSearch(event) {
                setSearchTravel(event.target.value)

    }


    function handleDestination(event) {
        setDestination(event.target.value)
        setFilteredTravel(true)
    }

    function handleContinent(event) {
        setContinent(event.target.value)
        setFilteredTravel(true)
    }

    function handleMaxPrice(event) {
        setMaxPrice(Number(event.target.value))
         setFilteredTravel(true)
    }

    function handleTravelAgency(event) {
        setTravelAgency(event.target.value)
         setFilteredTravel(true)
    }

    function handleSortTravel(event) {
        setSortTravel(event.target.value)
         setFilteredTravel(true)
    }

    function handleReset() {
        setDestination("All");
        setContinent("All");
        setMaxPrice(7000000);
        setSortTravel("cheapest");
        setTravelAgency("All")
         setFilteredTravel(false)
         setSearchTravel("")
    }


    return (
        <>

        <h1>Search your preferred Travel Packages</h1>
        <input onChange={handleSearch} type="text" value={searchTravel} placeholder="Search Travel Package"/>
    

        <h1>Filter your preferred Travel Packages:</h1>

         <div>
        <label>Select Travel Agency</label>
        <select name="travelAgency" id="travelAgency" value={travelAgency} onChange={handleTravelAgency}>
            <option value="All">All Travel Agencies</option>
            <option value="Wayfare Travels">Wayfare Travels</option>
            <option value="Travel with BWW">Travel with BWW</option>
            <option value="Travelwings Travels">Travelwings Travels</option>
    
        </select>
       </div>

       <div>
        <label>Select destination</label>
        <select name="destination" id="destination" value={destination} onChange={handleDestination}>
            <option value="All">All Destinations</option>
            <option value="Qatar">Qatar</option>
            <option value="Lebanon">Lebanon</option>
            <option value="Ghana">Ghana</option>
            <option value="Rwanda">Rwanda</option>
            <option value="Zambia">Zambia</option>
            <option value="South Africa">South Africa</option>
            <option value="Tanzania">Tanzania</option>
        </select>
       </div>

      <div>
        <label>Select Continent</label>
        <select name="continent" id="continent" value={continent} onChange={handleContinent}>
            <option value="All">All Continents</option>
            <option value="Middle East/Asia">Middle East/Asia</option>
            <option value="Asia">Asia</option>
            <option value="West Africa">West Africa</option>
            <option value="East Africa">East Africa</option>
            <option value="Southern Africa">South Africa</option>
        </select>
       </div>

       <div>
        <label>Select Prices</label>
        <select name="price" id="price" value={maxPrice} onChange={handleMaxPrice}>
            <option value="7000000">All prices</option>
            <option value="3000000">Up to #3,000,000</option>
            <option value="4000000">Up to #4,000,000</option>
            <option value="3200000">Up to #3,200,000</option>
            <option value="6000000">Up to #6,000,000</option>
            <option value="3700000">Up to #3,700,000</option>
            <option value="5400000">Up to #5,400,000</option>
            <option value="1000000">Up to #1,000,000</option>
            <option value="3400000">Up to #3,400,000</option>
             <option value="2000000">Up to #2,000,000</option>
            <option value="5200000">Up to #5,200,000</option>
        </select>
       </div>

        <div>
        <select name="sortTravel" id="sortTravel" value={sortTravel} onChange={handleSortTravel}>
            <option value="cheapest">Cheapest Prices</option>
            <option value="mostExpensive">Most Expensive Prices</option>
        </select>
       </div>

       <button onClick={handleReset}>
        Reset Filter
       </button>

       <div>
        { visibleTravel.length > 0 ?
(
        <ul>
            {displayTravels}
        </ul> 
) : (
    <p>
        {hasSearch ?
         "Sorry, no match found!" :
         "Sorry, no packages match your filters"
        }
    </p>
       
   ) }
       </div>

        </>
    );
}

export default WorkWithArray;