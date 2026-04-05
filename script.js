function showDate() {
    var date = new Date();
    var current_day = date.getDay();
    var current_month = date.getMonth();
    var current_year = date.getFullYear();
    var daylist = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var monthlist = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var day = daylist[current_day];
    var month = monthlist[current_month];
    var year = current_year;
    var full_date = date + ", "+ month + " "+ year;
    document.getElementById("My-Calender").innerHTML = full_date;
}
showDate();