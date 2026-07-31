function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    window.location.href = "index.html";
}

window.addEventListener("DOMContentLoaded", function () {
    loadDashBoardDetails();
});

async function loadDashBoardDetails() {
    console.log("Loading dashboard details...");
    debugger;
  
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");

    if (!token || !email) {
        window.location.href = "/login.html";
        return;
    }

    try {
        console.log("Fetching dashboard details with token:", token);
        const response = await fetch("http://localhost:8080/schedule_api" + "?email=" + email, {
            method: "GET",
            headers: {
                "content-type": "application/json",
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            throw new Error("Please Login First");
        }

        const data = await response.json();
        renderDashboard(data);

    } catch (error) {
        console.error("Error fetching dashboard details:", error);
    }
}

function renderDashboard(response) {

    document.getElementById("name").innerText = response.name+" 👋";
    document.getElementById("email").innerText = response.email;

    let upcomingDiv = document.getElementById("upcoming-meetings");
    upcomingDiv.innerHTML = "";

    let completedDiv = document.getElementById("completed-meetings");
    completedDiv.innerHTML = "";

    response.meetings.forEach(item => {
        debugger;
        let div = document.createElement("div");
        div.classList.add("meeting-card");

        let html = "";
         if (item.status) {
            html += `<h5>${item.status}</h5>`;
        }
        if (item.serviceType) {
            html += `<h4>${item.serviceType}</h4>`;
        }
       
        if (item.date) {
            let date=item.date.split("T")[0];
            html += `<p>${date}</p>`;
        }
        if (item.message) {
            html += `<p>${item.message}</p>`;
        }
        html+='<button class="btn-cancel"onclick="cancelMeeting()">Cancel</button>';
        div.innerHTML = html;

        if (item.status === "UPCOMMING") {
            upcomingDiv.appendChild(div);
        } else if (item.status === "COMPLETED") {
            completedDiv.appendChild(div);
        }
    });
}

function cancelMeeting() {




}