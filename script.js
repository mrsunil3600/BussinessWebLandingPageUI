console.log("Window Loded");
// document.getElementById("contact-form").addEventListener("submit", function(event){
//      let name = document.getElementById("name").value;
//     alert("Thank you for your submission, " + name + "! We will get back to you shortly.");
//     console.log(name);

// });

document.getElementById("login").addEventListener("click", function() {
    const token = localStorage.getItem("token");
    if(token){
        window.location.href = "dashboard.html";
    }else{
        window.location.href = "login.html";
    }
});

window.addEventListener("DOMContentLoaded", function () {
    const loginbutton=document.getElementById("login");
    const token = localStorage.getItem("token");
    if(!token){
        loginbutton.innerText="Login";
    }else{
        loginbutton.innerText="Dashboard";
    }
});
// console.log(document.querySelector(".contact-form"));
// document.querySelector(".contact-form").addEventListener("submit", async (e)=>{
//     e.preventDefault();
//     const name=e.target[0].value;
//     const email=e.target[1].value;
//     const date=e.target[2].value;
//     const serviceType=e.target[4].value;
//     const message=e.target[3].value;
    
//     const token =localStorage.getItem("token");
//     const response=await fetch("http://localhost:8080/schedule_api",{
//         method:"POST",
//         headers:{
//             "content-type":"application/json",
//             "Authorization":token?`Bearer ${token}`:""
//         }
//         ,
//         body:JSON.stringify({name,email,date})
//     })

//     const data=await response.text();
   

//     if(response.ok){
//         alert("Meeting scheduled successfully!");
//     }else{
//          alert("Please login to schedule a meeting.");
//         window.location.href="login.html";
//     }
// });