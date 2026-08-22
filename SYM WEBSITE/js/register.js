/* =========================================================
   TRIQUETRA'26 - REGISTRATION JAVASCRIPT
========================================================= */


document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("symposiumForm");

    const message =
        document.getElementById("registrationMessage");


    if (!form) {
        return;
    }


    /* =====================================================
       FORM SUBMISSION
    ===================================================== */

    form.addEventListener("submit", function (event) {

        event.preventDefault();


        /* Get form values */

        const fullname =
            document.getElementById("fullname").value.trim();

        const email1 =
            document.getElementById("participant1Email").value.trim();

        const email2 =
            document.getElementById("participant2Email").value.trim();

        const gender =
            document.getElementById("gender").value;

        const mobile =
            document.getElementById("mobile").value.trim();

        const department =
            document.getElementById("department").value;

        const year =
            document.getElementById("year").value;

        const eventName =
            document.getElementById("eventSelect").value;


        /* =================================================
           BASIC VALIDATION
        ================================================= */

        if (
            !fullname ||
            !email1 ||
            !gender ||
            !mobile ||
            !department ||
            !year ||
            !eventName
        ) {

            showMessage(
                "Please fill in all required fields.",
                false
            );

            return;

        }


        /* Mobile validation */

        const mobilePattern = /^[0-9]{10}$/;

        if (!mobilePattern.test(mobile)) {

            showMessage(
                "Please enter a valid 10-digit mobile number.",
                false
            );

            return;

        }


        /* =================================================
           REGISTRATION DATA
        ================================================= */

        const registrationData = {

            fullname: fullname,

            participant1Email: email1,

            participant2Email: email2,

            gender: gender,

            mobile: mobile,

            department: department,

            year: year,

            event: eventName,

            registeredAt: new Date().toISOString()

        };


        console.log(
            "Registration Data:",
            registrationData
        );


        /* =================================================
           TEMPORARY LOCAL STORAGE
           
           This allows you to test the registration page
           before connecting your Flask backend.
        ================================================= */

        let registrations =
            JSON.parse(
                localStorage.getItem("triquetraRegistrations")
            ) || [];


        registrations.push(registrationData);


        localStorage.setItem(
            "triquetraRegistrations",
            JSON.stringify(registrations)
        );


        /* =================================================
           SUCCESS
        ================================================= */

        showMessage(
            "Registration successful! Your event pass has been reserved.",
            true
        );


        /* Reset form */

        form.reset();


    });


    /* =====================================================
       MESSAGE FUNCTION
    ===================================================== */

    function showMessage(text, success) {

        message.textContent = text;

        message.classList.add("show");


        if (success) {

            message.style.background =
                "rgba(34, 197, 94, 0.1)";

            message.style.borderColor =
                "rgba(34, 197, 94, 0.25)";

            message.style.color =
                "#86efac";

        } else {

            message.style.background =
                "rgba(239, 68, 68, 0.1)";

            message.style.borderColor =
                "rgba(239, 68, 68, 0.25)";

            message.style.color =
                "#fca5a5";

        }


        setTimeout(function () {

            message.classList.remove("show");

        }, 5000);

    }


});