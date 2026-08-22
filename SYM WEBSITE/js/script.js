/* =========================================
   EVENT COUNTDOWN
========================================= */

const eventDate =
    new Date("August 24, 2026 12:00:00").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference = eventDate - now;


    if (difference <= 0) {

        document.getElementById("timerHeader").innerHTML =
            '<i class="fa-solid fa-rocket"></i> EVENT HAS BEGUN!';


        document.getElementById("timerGrid").innerHTML =
            `
            <div style="
                grid-column:1/-1;
                font-size:1.2rem;
                font-weight:700;
                color:#4ade80;
            ">
                Event is Live Now!
            </div>
            `;

        return;
    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (difference %
                (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (difference %
                (1000 * 60 * 60))
            /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (difference %
                (1000 * 60))
            /
            1000
        );


    document.getElementById("days").textContent =
        days < 10 ? "0" + days : days;


    document.getElementById("hours").textContent =
        hours < 10 ? "0" + hours : hours;


    document.getElementById("minutes").textContent =
        minutes < 10 ? "0" + minutes : minutes;


    document.getElementById("seconds").textContent =
        seconds < 10 ? "0" + seconds : seconds;
}


setInterval(updateCountdown, 1000);

updateCountdown();



/* =========================================
   REGISTRATION STORAGE
========================================= */

let registrations =
    JSON.parse(
        localStorage.getItem(
            "triquetra_registrations"
        )
    ) || [];


const eventNames = {
    codecraze: "Code Craze"
};



/* =========================================
   SCROLL PROGRESS
========================================= */

window.addEventListener("scroll", () => {

    const winScroll =
        document.documentElement.scrollTop;


    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;


    const percentage =
        height > 0
            ? (winScroll / height) * 100
            : 0;


    document.getElementById(
        "progressBar"
    ).style.width =
        percentage + "%";

});



/* =========================================
   REVEAL ANIMATION
========================================= */

const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "active"
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


document
    .querySelectorAll(".reveal")
    .forEach(element => {

        observer.observe(element);

    });



/* =========================================
   SELECT EVENT
========================================= */

function selectEvent(eventId) {

    const eventSelect =
        document.getElementById(
            "eventSelect"
        );


    eventSelect.value = eventId;


    document
        .getElementById("register")
        .scrollIntoView({
            behavior: "smooth"
        });

}



/* =========================================
   FORM SUBMISSION
========================================= */

document
    .getElementById("symposiumForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const newEntry = {

                id:
                    "REG-" +
                    Math.floor(
                        1000 +
                        Math.random() * 9000
                    ),

                name:
                    document.getElementById(
                        "fullname"
                    ).value,

                email1:
                    document.getElementById(
                        "participant1Email"
                    ).value,

                email2:
                    document.getElementById(
                        "participant2Email"
                    ).value,

                gender:
                    document.getElementById(
                        "gender"
                    ).value,

                phone:
                    document.getElementById(
                        "mobile"
                    ).value,

                department:
                    document.getElementById(
                        "department"
                    ).value,

                year:
                    document.getElementById(
                        "year"
                    ).value,

                event:
                    eventNames[
                        document.getElementById(
                            "eventSelect"
                        ).value
                    ] || "Code Craze"

            };


            registrations.push(newEntry);


            localStorage.setItem(
                "triquetra_registrations",
                JSON.stringify(
                    registrations
                )
            );


            showToast(
                `Registration confirmed for ${newEntry.name}!`
            );


            this.reset();


            renderAdminDashboard();

        }
    );



/* =========================================
   TOAST
========================================= */

function showToast(message) {

    const toast =
        document.getElementById("toast");


    document.getElementById(
        "toastMessage"
    ).textContent = message;


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}



/* =========================================
   ADMIN MODAL
========================================= */

function openAdminModal() {

    document
        .getElementById("adminModal")
        .classList.add("active");

}


function closeAdminModal() {

    document
        .getElementById("adminModal")
        .classList.remove("active");

}



/* =========================================
   ADMIN LOGIN
========================================= */

document
    .getElementById("adminLoginForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const username =
                document
                    .getElementById(
                        "adminUsername"
                    )
                    .value
                    .trim();


            const password =
                document
                    .getElementById(
                        "adminPassword"
                    )
                    .value
                    .trim();


            /*
              Change these credentials
              before deploying.
            */

            if (
                username === "Gokulnath" &&
                password === "Gokul@#123"
            ) {

                document
                    .getElementById(
                        "adminLoginCard"
                    )
                    .style.display = "none";


                document
                    .getElementById(
                        "adminDashboardContainer"
                    )
                    .style.display = "flex";


                renderAdminDashboard();

            } else {

                showToast(
                    "Invalid Username or Password!"
                );

            }

        }
    );



/* =========================================
   ADMIN LOGOUT
========================================= */

function adminLogout() {

    document.getElementById(
        "adminUsername"
    ).value = "";


    document.getElementById(
        "adminPassword"
    ).value = "";


    document.getElementById(
        "adminLoginCard"
    ).style.display = "block";


    document.getElementById(
        "adminDashboardContainer"
    ).style.display = "none";

}



/* =========================================
   ADMIN DASHBOARD
========================================= */

function renderAdminDashboard() {

    const tbody =
        document.getElementById(
            "registrationsTableBody"
        );


    tbody.innerHTML = "";


    let trackCounts = {};


    registrations.forEach(
        (item, index) => {

            trackCounts[item.event] =
                (
                    trackCounts[item.event] ||
                    0
                ) + 1;


            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>
                    <strong>${item.id}</strong>
                </td>

                <td>
                    ${item.name}
                </td>

                <td>
                    ${item.email1}
                </td>

                <td>
                    ${item.email2 || "-"}
                </td>

                <td>
                    ${item.gender}
                </td>

                <td>
                    ${item.phone}
                </td>

                <td>
                    ${item.department}
                </td>

                <td>
                    ${item.year}
                </td>

                <td>
                    <span class="event-tag">
                        ${item.event}
                    </span>
                </td>

                <td>

                    <button
                        class="action-btn-del"
                        onclick="deleteRegistration(${index})"
                        title="Delete Record"
                    >

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            `;


            tbody.appendChild(row);

        }
    );


    document.getElementById(
        "statTotal"
    ).textContent =
        registrations.length;


    let topTrack = "-";

    let maxCount = 0;


    for (
        const [track, count]
        of Object.entries(trackCounts)
    ) {

        if (count > maxCount) {

            maxCount = count;

            topTrack = track;

        }

    }


    document.getElementById(
        "statTopTrack"
    ).textContent =
        topTrack;

}



/* =========================================
   DELETE REGISTRATION
========================================= */

function deleteRegistration(index) {

    if (
        confirm(
            "Are you sure you want to delete this registration?"
        )
    ) {

        registrations.splice(index, 1);


        localStorage.setItem(
            "triquetra_registrations",
            JSON.stringify(
                registrations
            )
        );


        renderAdminDashboard();

    }

}



/* =========================================
   SEARCH TABLE
========================================= */

function filterTable() {

    const search =
        document
            .getElementById(
                "tableSearch"
            )
            .value
            .toLowerCase();


    const rows =
        document.querySelectorAll(
            "#registrationsTableBody tr"
        );


    rows.forEach(row => {

        const text =
            row.textContent.toLowerCase();


        row.style.display =
            text.includes(search)
                ? ""
                : "none";

    });

}



/* =========================================
   EXPORT CSV
========================================= */

function exportCSV() {

    if (registrations.length === 0) {

        showToast(
            "No registrations to export!"
        );

        return;

    }


    let csv =
        "Reg ID,Name,Email 1,Email 2,Gender,Phone,Department,Year,Event\n";


    registrations.forEach(item => {

        csv +=
            `"${item.id}",` +
            `"${item.name}",` +
            `"${item.email1}",` +
            `"${item.email2 || ""}",` +
            `"${item.gender}",` +
            `"${item.phone}",` +
            `"${item.department}",` +
            `"${item.year}",` +
            `"${item.event}"\n`;

    });


    const blob =
        new Blob(
            [csv],
            {
                type: "text/csv"
            }
        );


    const url =
        window.URL.createObjectURL(
            blob
        );


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "triquetra_registrations.csv";


    link.click();


    window.URL.revokeObjectURL(url);

}