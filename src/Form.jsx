import { useState } from "react";

function Form() {


    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""

    }    )
    function handleSubmit(event) {
    
          if (formData.username === "") {
            alert("Please provide your name")
            return;
          }

            if (formData.email === "") {
            alert("Please provide your email")
            return;
        }

        if (formData.password === "") {
            alert("Please provide your password")
            return;
        }

         event.preventDefault()
        alert("Registration successful!")


    }

    function handleName(event){
        setFormData({
            ...formData,
            name: event.preventDefault()
        })}

        function handleEmail(event) {
            setFormData({
                ...formData,
                email: event.preventDefault()
            })
        }

        function handlePassword(event) {
            setFormData({
                ...formData,
                password:  event.preventDefault()
            });
        }

      

    return (
        <>
<form onSubmit={handleSubmit}>
    <div>
        <label>Username: </label>
         <input type="text" value={formData.name} onChange={handleName} placeholder="Enter your Username" />
    </div>
    
    <div>
        <label>Email: </label>
         <input value={formData.email} type="email" onChange={handleEmail} placeholder="Enter your Email" />
    </div>

    <div>
          <label>Password: </label>
         <input value={formData.password} type="password" onChange={handlePassword} placeholder="Enter your Password" />
    </div>
    
    
    <button type="submit">Submit</button>

</form>
        </>
    )
}

export default Form
