import { useState } from "react";

function Form() {


    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
     
    }    )

    const [error, setError] = useState("");
    const [travelClass, setTravelClass] = useState("");
    const [activities, setActivities] = useState([]);

    function handleSubmit(event) {
        event.preventDefault()
    
          if (formData.username === "") {
            setError("Please provide your name")
            return;
          }

            if (formData.email === "") {
            setError("Please provide your email")
            return;
        }

        if (!formData.email.includes("@")) {
            setError(`Email must include "@"`)
            return;
        }

        if (formData.password === "") {
            setError("Please provide your password")
            return;
        }

        if (travelClass === "") {
  setError("Please select your travel class");
  return;
}

          setError("");
        alert("Registration successful!")
       


    }

    function handleName(event){
        setFormData({
            ...formData,
            username: event.target.value
        })}

        function handleEmail(event) {
            setFormData({
                ...formData,
                email: event.target.value
            })
        }

        function handlePassword(event) {
            setFormData({
                ...formData,
                password: event.target.value
            });
        }

 function handleRadio(event) {
            setTravelClass(event.target.value)
        }
      
       function handleCheckbox(event) {
        const { value, checked } = event.target;

        if (checked) {
            setActivities([...activities, value]);
        } else {
            setActivities(activities.filter((activity) => activity !== value))
        }
       }

    return (
        <>
<form onSubmit={handleSubmit} noValidate>
    <div>
        <label>Username: </label>
         <input type="text" value={formData.username} onChange={handleName} placeholder="Enter your Username" />
    </div>
    
    <div>
        <label>Email: </label>
         <input value={formData.email} type="email" onChange={handleEmail} placeholder="Enter your Email" />
    </div>

    <div>
          <label>Password: </label>
          <input value={formData.password} type="password" onChange={handlePassword} placeholder="Enter your Password" />
    </div>

    <label>
        <input checked={travelClass === "Economy"} onChange={handleRadio} type="radio" name="travelClass" value="Economy"/>
           Economy
    </label>
    
    <label>
        <input checked={travelClass === "Business"} onChange={handleRadio} type="radio" name="travelClass" value="Business"/>
         Business
    </label>

    <label>
        <input checked={travelClass === "First Class"} onChange={handleRadio} type="radio" name="travelClass" value="First Class"/>
         First Class
    </label>

<div>
    <h3>Select your activities</h3>
     <label>
        <input checked={activities.includes("Swimming")} onChange={handleCheckbox} type="checkbox" value="Swimming"/>
        Archery
    </label>

    <label>
        <input checked={activities.includes("Ziplining")} onChange={handleCheckbox} type="checkbox" value="Ziplining" />
        Ziplining
    </label>

    <label>
        <input checked={activities.includes("Quad Biking")} onChange={handleCheckbox} type="checkbox" value="Quad Biking" />
        Quad Biking
    </label>

    <label>
        <input checked={activities.includes("Mountaineering")} onChange={handleCheckbox} type="checkbox" value="Mountaineering" />
        Mountaineering
    </label>

</div>
   

    <p>
{ error && <p>{error}</p>}
    <button type="submit">Submit</button>
    </p>

</form>
        </>
    )
}

export default Form
