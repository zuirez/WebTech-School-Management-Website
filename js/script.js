var schoolname = "ABC high school";
var totalStudents = 1200;
var currentyear = new Date().getFullYear();


document.getElementById("schoolName").textContent =
"Welcome to " + schoolName;
document.getElementById("Year").textContent = currentyear;

var clubs = [
"Science club",
"Sports club",
"Debate club",
"ICT club",
"Cultural club",
];

function displayClubs() {
  var list = document.getElementById("clubsList");
    list.innerHTML = "";
  for (var i = 0; i < clubs.length; i++) {
    var listItem = document.createElement("li");
    listItem.textContent = clubs[i];
    list.appendChild(listItem);
  }
}

displayClubs();

document.getElementById("addClubBtn").addEventListener("click", function () {
  var Club = document.getElementById("newClub").value.trim();
    if (Club !== "") {
        clubs.push(Club);
        displayClubs();
        document.getElementById("newClub").value = "";
    }
});

document.getElementById("deleteClubBtn").addEventListener("click", function () {
  if (clubs.length > 0) {
    clubs.pop();
    displayClubs();
  }
});
function calculateAge(){
    var birthYear =
    Number(document.getElementById("birthYear").value);
    var age = currentYear - birthYear;
    if(age<5){

        document.getElementById("result").textContent =
        "Not Eligible for Admission";

    }
    else{

        document.getElementById("result").textContent =
        "Eligible for Admission";

    }
    var name =
    document.getElementById("studentName").value;
    name = name.trim();
    document.getElementById("processedName").textContent =
    "Name : " + name.toUpperCase() +
    " | Length : " + name.length;

}










function changetheme(){
    document.body.classList.toggle("dark");

}

