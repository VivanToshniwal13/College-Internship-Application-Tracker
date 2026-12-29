
let applications = JSON.parse(
    localStorage.getItem("applications")
) || [];

const form = document.getElementById("internshipForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let application = {
        company: document.getElementById("company").value,
        role: document.getElementById("role").value,
        contact: document.getElementById("contact").value,
        deadline: document.getElementById("deadline").value,
        status: document.getElementById("status").value
    };

    applications.push(application);

    saveData();
    displayApplications();
    form.reset();
});

function saveData() {
    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );
}

function displayApplications() {

    let list = document.getElementById("applicationList");
    let search = document.getElementById("search")
        .value.toLowerCase();

    list.innerHTML = "";

    let filtered = applications
        .map((app, index) => ({...app, index}))
        .filter(app =>
            app.company.toLowerCase().includes(search)
        );

    filtered.forEach(function(app) {

        let row = document.createElement("tr");

        [app.company, app.role, app.contact,
         app.deadline, app.status].forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let action = document.createElement("td");

        let statusSelect = document.createElement("select");

        ["Pending", "Applied", "Interview",
         "Accepted", "Rejected"].forEach(status => {
            let option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            statusSelect.appendChild(option);
        });

        statusSelect.value = app.status;

        statusSelect.addEventListener("change", function() {
            applications[app.index].status = this.value;
            saveData();
            displayApplications();
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.addEventListener("click", function() {
            applications.splice(app.index, 1);
            saveData();
            displayApplications();
        });

        action.appendChild(statusSelect);
        action.appendChild(deleteBtn);
        row.appendChild(action);

        list.appendChild(row);
    });

    updateDashboard();
}

function updateDashboard() {

    document.getElementById("total").textContent =
        applications.length;

    document.getElementById("pending").textContent =
        applications.filter(a =>
            a.status === "Pending" || a.status === "Applied"
        ).length;

    document.getElementById("accepted").textContent =
        applications.filter(a =>
            a.status === "Accepted"
        ).length;

    document.getElementById("rejected").textContent =
        applications.filter(a =>
            a.status === "Rejected"
        ).length;
}

document.getElementById("search")
    .addEventListener("input", displayApplications);

displayApplications();
