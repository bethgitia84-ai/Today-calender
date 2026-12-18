function showTime() {
    var date = new Date();

    var day = date.getDate();
    var month = date.toLocaleString('en-US', { month: 'long' });
    var year = date.getFullYear();

    var weekday = date.toLocaleString('en-US', { weekday: 'long' });

    var today = weekday + ", " + day + " " + month + " " + year;

    document.getElementById("MyClockDisplay").innerText = today;

    setTimeout(showTime, 1000);
}

showTime();