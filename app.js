var is24 = false;
var theme = false;

function updateClock() {

    var date = new Date();
    
    var day = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY","THURSDAY", "FRIDAY", "SATURDAY"];
    var months = [ "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC" ];
    var time = [12,1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,5,6,7,8,9,10,11];

    
    var todayDay = day[date.getDay()];
    document.getElementById('day').innerHTML = todayDay;
    
    var todayDate = date.getDate();
    var currentMonth = months[date.getMonth()] ;
    var currentYear = date.getFullYear();
    
    document.getElementById('date').innerHTML = (todayDate + "/" + currentMonth + "/" + currentYear);

    if(!is24){
        var hour = time[date.getHours()];
        var min = date.getMinutes();
        var sec = date.getSeconds();
        
        if (hour < 10 ){ hour = "0" + hour}
        if (min < 10 ){ min = "0" + min}
        if (sec < 10 ){ sec = "0" + sec}
        
        document.getElementById('hour').innerHTML = hour;
        document.getElementById('min').innerHTML = min;
        document.getElementById('sec').innerHTML = sec;
        
        if (date.getHours() < 12){
            document.getElementById('ampm').innerHTML = "AM";
        } else{
            document.getElementById('ampm').innerHTML = "PM";
        }
    } else{
        var hour = date.getHours();
        var min = date.getMinutes();
        var sec = date.getSeconds();

        if (hour < 10 ){ hour = "0" + hour}
        if (min < 10 ){ min = "0" + min}
        if (sec < 10 ){ sec = "0" + sec}

        document.getElementById('hour').innerHTML = hour;
        document.getElementById('min').innerHTML = min;
        document.getElementById('sec').innerHTML = sec;
        document.getElementById('ampm').innerHTML = "";
    }
}

function changeThemecolor() {
    document.body.classList.toggle("light");
}

function timeFormat(){
    is24 = !is24;
    updateClock()
}



setInterval(updateClock, 1000);