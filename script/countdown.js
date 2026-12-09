"use strict"
// Get today's date and time
var today = new Date();

// Set the countdown target to December 31 at 11:59 PM
var endDate = new Date(today.getFullYear(), 11, 31, 23, 59, 0);

// Update the countdown every second
function countdown() {
    var now = new Date();

    // Calculate the difference between now and the end date
    var timeLeft = endDate - now;

    // Calculate days, hours, minutes, and seconds
    var days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    var hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    var minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
    var seconds = Math.floor((timeLeft / 1000) % 60);

    // Display the countdown
    document.getElementById("countdown").innerHTML = days + " Day " + hours + " Hours " + minutes + " Minutes " + seconds +  " Seconds ";

    // Stop when the countdown reaches zero
    if (timeLeft <= 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "The Gaming B&B is now gone yipe";
    }
}

// Run the countdown every second
countdown();
var timer = setInterval(countdown, 1000);
