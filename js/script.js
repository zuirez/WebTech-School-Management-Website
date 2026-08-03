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

document.getElementById("contactForm").addEventListener("submit",function(event){

    event.preventDefault();

    var name =
    document.getElementById("name").value.trim();

    var email =
    document.getElementById("email").value.trim();

    var phone =
    document.getElementById("phone").value.trim();

    var password =
    document.getElementById("password").value;

    var confirmPassword =
    document.getElementById("confirmPassword").value;

    var message =
    document.getElementById("message").value.trim();

    var error = document.getElementById("error");

    if(name=="" || email=="" || phone=="" || password=="" || confirmPassword=="" || message==""){

        error.innerHTML="Please fill all fields.";

        error.style.color="red";

        return;
    }
    var emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        error.innerHTML="Invalid Email.";
        return;

    }
    if(phone.length!=11){
        error.innerHTML="Phone must be 11 digits.";
        return;

    }
    if(password.length<6){
        error.innerHTML="Password must be at least 6 characters.";
        return;
    }
    if(password!=confirmPassword){
        error.innerHTML="Passwords do not match.";
        return;
    }
    error.style.color="green";
    error.innerHTML="Form Submitted Successfully.";

});
function clearForm(){
    document.getElementById("error").textContent="";
}
function changetheme(){
    document.body.classList.toggle("dark");

}

