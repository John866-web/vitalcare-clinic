
/* ==========================================
   VITALCARE CLINIC
   APPOINTMENT JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       SELECT ELEMENTS
    ====================================== */

    const appointmentForm = document.getElementById("appointmentForm");

    const patientName = document.getElementById("patientName");

    const patientEmail = document.getElementById("patientEmail");

    const patientPhone = document.getElementById("patientPhone");

    const department = document.getElementById("department");

    const appointmentDate = document.getElementById("appointmentDate");

    const patientMessage = document.getElementById("patientMessage");


    if (!appointmentForm) return;


    /* ======================================
       SET MINIMUM APPOINTMENT DATE
    ====================================== */

    if (appointmentDate) {

        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        appointmentDate.setAttribute("min", localDate);

    }


    /* ======================================
       VALIDATION FUNCTIONS
    ====================================== */

    function showError(input, message) {

        const formGroup = input.closest(".form-group");

        if (!formGroup) return;

        removeError(input);

        const error = document.createElement("small");

        error.className = "form-error";

        error.textContent = message;

        error.style.color = "#dc2626";

        error.style.display = "block";

        error.style.marginTop = "6px";

        error.style.fontSize = "12px";

        formGroup.appendChild(error);

        input.style.borderColor = "#dc2626";

    }


    function removeError(input) {

        const formGroup = input.closest(".form-group");

        if (!formGroup) return;

        const existingError = formGroup.querySelector(".form-error");

        if (existingError) {

            existingError.remove();

        }

        input.style.borderColor = "";

    }


    function validateName() {

        const name = patientName.value.trim();

        if (name.length < 3) {

            showError(
                patientName,
                "Please enter your full name."
            );

            return false;

        }

        removeError(patientName);

        return true;

    }


    function validateEmail() {

        const email = patientEmail.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showError(
                patientEmail,
                "Please enter a valid email address."
            );

            return false;

        }

        removeError(patientEmail);

        return true;

    }


    function validatePhone() {

        const phone = patientPhone.value.trim();

        const phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(phone)) {

            showError(
                patientPhone,
                "Please enter a valid 10-digit phone number."
            );

            return false;

        }

        removeError(patientPhone);

        return true;

    }


    function validateDepartment() {

        if (!department.value) {

            showError(
                department,
                "Please select a department."
            );

            return false;

        }

        removeError(department);

        return true;

    }


    function validateDate() {

        if (!appointmentDate.value) {

            showError(
                appointmentDate,
                "Please select an appointment date."
            );

            return false;

        }

        const selectedDate = new Date(
            appointmentDate.value + "T00:00:00"
        );

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {

            showError(
                appointmentDate,
                "Please select today or a future date."
            );

            return false;

        }

        removeError(appointmentDate);

        return true;

    }


    /* ======================================
       REAL-TIME VALIDATION
    ====================================== */

    const fields = [
        patientName,
        patientEmail,
        patientPhone,
        department,
        appointmentDate
    ];

    fields.forEach(field => {

        if (!field) return;

        field.addEventListener("input", () => {

            removeError(field);

        });

        field.addEventListener("change", () => {

            removeError(field);

        });

    });


    /* ======================================
       SUCCESS MESSAGE
    ====================================== */

    function showSuccessMessage() {

        const oldMessage = document.querySelector(
            ".appointment-success"
        );

        if (oldMessage) {

            oldMessage.remove();

        }

        const success = document.createElement("div");

        success.className = "appointment-success";

        success.innerHTML = `
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>

            <div class="success-content">
                <h3>Appointment Request Received!</h3>
                <p>
                    Thank you for choosing VITALCARE CLINIC.
                    Your request has been recorded in this demo.
                </p>
            </div>
        `;

        success.style.cssText = `
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 20px;
            margin-bottom: 20px;
            background: #ecfdf5;
            border: 1px solid #a7f3d0;
            border-radius: 12px;
            color: #065f46;
        `;

        const heading = success.querySelector("h3");

        heading.style.marginBottom = "6px";

        const paragraph = success.querySelector("p");

        paragraph.style.fontSize = "13px";

        appointmentForm.parentNode.insertBefore(
            success,
            appointmentForm
        );

        success.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    /* ======================================
       FORM SUBMISSION
    ====================================== */

    appointmentForm.addEventListener("submit", event => {

        event.preventDefault();

        const isNameValid = validateName();

        const isEmailValid = validateEmail();

        const isPhoneValid = validatePhone();

        const isDepartmentValid = validateDepartment();

        const isDateValid = validateDate();


        const isFormValid =
            isNameValid &&
            isEmailValid &&
            isPhoneValid &&
            isDepartmentValid &&
            isDateValid;


        if (!isFormValid) {

            const firstError = appointmentForm.querySelector(
                ".form-error"
            );

            if (firstError) {

                firstError.closest(".form-group")
                    ?.querySelector("input, select, textarea")
                    ?.focus();

            }

            return;

        }


        /* DEMO FORM SUBMISSION */

        const appointmentData = {

            name: patientName.value.trim(),

            email: patientEmail.value.trim(),

            phone: patientPhone.value.trim(),

            department: department.value,

            date: appointmentDate.value,

            message: patientMessage
                ? patientMessage.value.trim()
                : ""

        };


        console.log(
            "Appointment Request:",
            appointmentData
        );


        showSuccessMessage();

        appointmentForm.reset();

        console.log(
            "VITALCARE Appointment Form Submitted Successfully"
        );

    });


    console.log("VITALCARE Appointment System Initialized");

});
