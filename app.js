$(document).ready(function () {


    let employeeDataTable = $("#employeeTable").DataTable({
        pageLength: 5
    });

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
    function () {

        selectedEmployeeId = Number($(this).data("id"));

        $("#deletePopup").show();

        }
    );

    $("#cancelDelete").click(function () {

        $("#deletePopup").hide();

        selectedEmployeeId = null;

    });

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

        employeeDataTable.clear();

        employees.forEach((employee, index) => {

            employeeDataTable.row.add([

                index + 1,

                employee.name,

                employee.email,

                employee.department,

                "₹" + employee.salary.toLocaleString(),

                employee.joiningDate,

                `
                <button
                    class="btn btn-danger btn-sm deleteBtn"
                    data-id="${employee.id}">
                    Delete
                </button>
                `
            ]);

        });

        employeeDataTable.draw();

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