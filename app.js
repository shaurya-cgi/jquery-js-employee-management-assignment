$(document).ready(function () {

    let employees = JSON.parse(
        localStorage.getItem("employees")
    ) || [];

    let activities = JSON.parse(
        localStorage.getItem("activities")
    ) || [];

    let selectedEmployeeId = null;

    function saveEmployees() {

        localStorage.setItem(
            "employees",
            JSON.stringify(employees)
        );

    }

    function saveActivities() {

        localStorage.setItem(
            "activities",
            JSON.stringify(activities)
        );

    }


    renderEmployees();
    renderActivities();
    updateDashboard();

    $("#employeeForm").submit(function (e) {

        e.preventDefault();

        let employee = {

            id: Date.now(),

            name: $("#name").val(),

            email: $("#email").val(),

            department: $("#department").val(),

            salary: Number($("#salary").val()),

            joiningDate: $("#joiningDate").val()

        };

        employees.push(employee);

        activities.unshift({

            dateTime: new Date().toLocaleString(),

            name: employee.name,

            department: employee.department,

            type: "Added"

        });

        saveEmployees();
        saveActivities();

        renderEmployees();
        renderActivities();
        if(activities.length > 5){
            activities.clear();
        }
        updateDashboard();

        this.reset();

    });


    $("#employeeTable").on(
        "click",
        ".deleteBtn",
        function(){

            selectedEmployeeId = $(this)
                .closest("tr")
                .data("id");

            $("#deletePopup").css(
                "display",
                "flex"
            );
        }
    );

    $("#confirmDelete").click(function(){

        let employee = employees.find(
            emp => emp.id === selectedEmployeeId
        );

        activities.unshift({

            dateTime: new Date().toLocaleString(),

            name: employee.name,

            department: employee.department,

            type: "Deleted"

        });

        employees = employees.filter(
            emp => emp.id !== selectedEmployeeId
        );

        saveEmployees();
        saveActivities();

        renderEmployees();
        renderActivities();
        updateDashboard();

        $("#deletePopup").hide();

        selectedEmployeeId = null;

    });
    

    function renderEmployees() {

        let rows = "";

        employees.forEach((employee, index) => {

            rows += `
                <tr data-id="${employee.id}">

                    <td>${index + 1}</td>

                    <td>${employee.name}</td>

                    <td>${employee.email}</td>

                    <td>${employee.department}</td>

                    <td>₹${employee.salary.toLocaleString()}</td>

                    <td>${employee.joiningDate}</td>

                    <td>

                        <button
                            class="btn btn-danger btn-sm deleteBtn">

                            Delete

                        </button>

                    </td>

                </tr>
            `;
        });

        $("#employeeTable tbody").html(rows);

    }

    function renderActivities() {

        let html = "";

        activities.forEach(activity => {

            html += `
                <li class="list-group-item d-flex justify-content-between">

                    <div>

                        <strong>${activity.type}</strong>
                        -
                        ${activity.name}
                        ${activity.department}

                    </div>

                    <small class="text-muted">

                        ${activity.dateTime}

                    </small>

                </li>
            `;
        });

        $("#activityList").html(html);

    }

    function updateDashboard() {

        let totalEmployees = employees.length;

        let totalSalary = employees.reduce(
            (sum, employee) =>
                sum + employee.salary,
            0
        );

        let averageSalary =
            totalEmployees > 0
                ? totalSalary / totalEmployees
                : 0;

        let departments = [
            ...new Set(
                employees.map(
                    emp => emp.department
                )
            )
        ];

        $("#totalEmployees")
            .text(totalEmployees);

        $("#totalSalary")
            .text("₹" + totalSalary.toLocaleString());

        $("#avgSalary")
            .text("₹" + averageSalary.toFixed(2));

        $("#departmentCount")
            .text(departments.length);

    }

    $( function() {
        $( "#joiningDate" ).datepicker();
    } );

});