const form=document.getElementById("Registrationform");

form.addEventListener("submit",function(event){
    event.preventDefault();

    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;

    fetch("http://localhost:3000/register",{

        method:"POST",
        headers: {
        "Content-Type" : "application/json"
      },
      body: JSON.stringify({email: email,
    password: password})
    })
    .then(res=>res.json())
    .then(data=>{
        alert(data.message);
    });
});