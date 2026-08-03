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

document.getElementById("addclubButton").addEventListener("click", function () {
  var Club = document.getElementById("newClub").value.trim();
    if (Club !== "") {
        clubs.push(Club);
        displayClubs();
        document.getElementById("newClub").value = "";
    }
});

