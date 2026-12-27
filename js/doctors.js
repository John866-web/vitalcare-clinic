
/* ==========================================
   VITALCARE CLINIC
   DOCTORS JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       SELECT ELEMENTS
    ====================================== */

    const doctorsGrid = document.querySelector(".doctors-grid");

    const doctorCards = document.querySelectorAll(".doctor-card");

    const doctorSearch = document.getElementById("doctorSearch");

    const departmentFilter = document.getElementById("doctorDepartmentFilter");

    const noResults = document.getElementById("noDoctorsFound");


    if (!doctorsGrid || doctorCards.length === 0) return;


    /* ======================================
       CREATE SEARCH CONTROLS
       Only when they don't exist in HTML
    ====================================== */

    let searchContainer = document.querySelector(
        ".doctor-search-container"
    );

    if (!searchContainer) {

        searchContainer = document.createElement("div");

        searchContainer.className = "doctor-search-container";

        searchContainer.style.cssText = `
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-bottom: 35px;
        `;

        searchContainer.innerHTML = `
            <input
                type="search"
                id="doctorSearch"
                placeholder="Search doctors..."
                aria-label="Search doctors"
                style="
                    flex: 1;
                    min-width: 200px;
                    padding: 14px 18px;
                    border: 1px solid var(--border);
                    border-radius: 10px;
                    background: var(--surface);
                    color: var(--text);
                    outline: none;
                "
            >

            <select
                id="doctorDepartmentFilter"
                aria-label="Filter doctors by department"
                style="
                    min-width: 190px;
                    padding: 14px;
                    border: 1px solid var(--border);
                    border-radius: 10px;
                    background: var(--surface);
                    color: var(--text);
                    outline: none;
                "
            >
                <option value="all">All Departments</option>
                <option value="cardiology">Cardiology</option>
                <option value="neurology">Neurology</option>
                <option value="pediatrics">Pediatrics</option>
                <option value="general">General Medicine</option>
            </select>
        `;

        doctorsGrid.parentNode.insertBefore(
            searchContainer,
            doctorsGrid
        );

    }


    /* ======================================
       GET SEARCH ELEMENTS
    ====================================== */

    const searchInput = document.getElementById("doctorSearch");

    const filterSelect = document.getElementById(
        "doctorDepartmentFilter"
    );


    /* ======================================
       CREATE NO RESULTS MESSAGE
    ====================================== */

    let emptyMessage = document.getElementById(
        "noDoctorsFound"
    );

    if (!emptyMessage) {

        emptyMessage = document.createElement("div");

        emptyMessage.id = "noDoctorsFound";

        emptyMessage.textContent =
            "No doctors found. Try another search.";

        emptyMessage.style.cssText = `
            display: none;
            text-align: center;
            padding: 35px 15px;
            color: var(--text-muted);
            font-size: 14px;
        `;

        doctorsGrid.parentNode.appendChild(emptyMessage);

    }


    /* ======================================
       GET DOCTOR INFORMATION
    ====================================== */

    function getDoctorDetails(card) {

        const name = card.querySelector("h3")?.textContent || "";

        const designation =
            card.querySelector(".doctor-specialty")?.textContent || "";

        const department =
            card.dataset.department || designation;

        return {
            name: name.toLowerCase(),
            designation: designation.toLowerCase(),
            department: department.toLowerCase()
        };

    }


    /* ======================================
       FILTER DOCTORS
    ====================================== */

    function filterDoctors() {

        const searchTerm = searchInput.value
            .trim()
            .toLowerCase();

        const selectedDepartment = filterSelect.value.toLowerCase();

        let visibleCount = 0;

        doctorCards.forEach(card => {

            const doctor = getDoctorDetails(card);

            const matchesSearch =
                doctor.name.includes(searchTerm) ||
                doctor.designation.includes(searchTerm) ||
                doctor.department.includes(searchTerm);

            const matchesDepartment =
                selectedDepartment === "all" ||
                doctor.department.includes(selectedDepartment);

            const shouldShow =
                matchesSearch && matchesDepartment;

            card.style.display = shouldShow ? "" : "none";

            if (shouldShow) {

                visibleCount++;

            }

        });


        /* SHOW EMPTY MESSAGE */

        emptyMessage.style.display =
            visibleCount === 0 ? "block" : "none";


        /* UPDATE RESULT COUNT */

        let resultCount = document.getElementById(
            "doctorResultCount"
        );

        if (!resultCount) {

            resultCount = document.createElement("p");

            resultCount.id = "doctorResultCount";

            resultCount.style.cssText = `
                font-size: 12px;
                color: var(--text-muted);
                margin-bottom: 18px;
            `;

            searchContainer.after(resultCount);

        }

        resultCount.textContent =
            `Showing ${visibleCount} of ${doctorCards.length} doctors`;

    }


    /* ======================================
       SEARCH EVENT
    ====================================== */

    searchInput.addEventListener("input", filterDoctors);


    /* ======================================
       DEPARTMENT FILTER EVENT
    ====================================== */

    filterSelect.addEventListener("change", filterDoctors);


    /* ======================================
       INITIALIZE
    ====================================== */

    filterDoctors();


    console.log("VITALCARE Doctors System Initialized");

});
