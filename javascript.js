// ====================================
// NKOZI BARBERS JAVASCRIPT
// ====================================

// Available booking times

let availableTimes = [
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
    "10:00 PM"
];

// ============================
// PAGE LOAD
// ============================

document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("availableTimes")) {
        displayAvailableTimes();
    }

});

// ============================
// DISPLAY AVAILABLE TIMES
// ============================

function displayAvailableTimes() {

    const availableList =
        document.getElementById("availableTimes");

    const timeSelect =
        document.getElementById("appointmentTime");

    if (!availableList || !timeSelect) {
        return;
    }

    availableList.innerHTML = "";

    timeSelect.innerHTML =
        '<option value="">Choose Time</option>';

    availableTimes.forEach(function (time) {

        // Available Times List

        const li =
            document.createElement("li");

        li.textContent = time;

        availableList.appendChild(li);

        // Time Dropdown

        const option =
            document.createElement("option");

        option.value = time;
        option.textContent = time;

        timeSelect.appendChild(option);

    });

}

// ============================
// BOOK APPOINTMENT
// ============================

function bookAppointment() {

    const customerName =
        document.getElementById("customerName").value.trim();

    const selectedTime =
        document.getElementById("appointmentTime").value;

    if (customerName === "" || selectedTime === "") {

        alert(
            "Please enter your name and select a booking time."
        );

        return;

    }

    const bookedList =
        document.getElementById("bookedTimes");

    const bookingItem =
        document.createElement("li");

    bookingItem.innerHTML =
        "<strong>" +
        customerName +
        "</strong> - " +
        selectedTime +
        " ";

    // Delete Button

    const deleteBtn =
        document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {

        bookedList.removeChild(bookingItem);

        availableTimes.push(selectedTime);

        displayAvailableTimes();

    };

    bookingItem.appendChild(deleteBtn);

    bookedList.appendChild(bookingItem);

    // Remove selected time

    availableTimes =
        availableTimes.filter(
            time => time !== selectedTime
        );

    displayAvailableTimes();

    document.getElementById("customerName").value = "";

    alert(
        "Appointment booked successfully!"
    );

}

// ============================
// PRODUCT QUEUE
// ============================

function addProduct() {

    const product =
        document.getElementById("productSelect").value;

    if (product === "") {

        alert(
            "Please select a product."
        );

        return;

    }

    const queue =
        document.getElementById("productQueue");

    const listItem =
        document.createElement("li");

    listItem.textContent =
        product + " - UGX 2,000";

    queue.appendChild(listItem);

}

// ============================
// HAIRSTYLE RECOMMENDER
// ============================

function suggestStyle() {

    const faceShape =
        document.getElementById("faceShape").value;

    const result =
        document.getElementById("suggestion");

    if (!result) {
        return;
    }

    let style;

    if (faceShape === "round") {

        style = "High Fade";

    } else if (faceShape === "oval") {

        style = "Buzz Cut";

    } else if (faceShape === "square") {

        style = "Classic Taper Fade";

    } else {

        style = "Please select a face shape.";

    }

    result.textContent =
        "Recommended Style: " +
        style;

}

// ============================
// PRICE CALCULATOR
// ============================

function calculatePrice() {

    const service =
        document.getElementById("serviceType").value;

    const priceResult =
        document.getElementById("priceResult");

    if (!priceResult) {
        return;
    }

    let total = 0;

    if (service === "Hair Cut") {

        total = 2000;

    } else if (service === "Beard Trim") {

        total = 2000;

    } else if (service === "Shaving") {

        total = 2000;

    } else {

        priceResult.textContent =
            "Please select a service.";

        return;

    }

    priceResult.textContent =
        "Total Cost: UGX " +
        total;

}

// ============================
// WELCOME MESSAGE
// ============================

console.log(
    "Welcome to Nkozi Barbers Website"
);