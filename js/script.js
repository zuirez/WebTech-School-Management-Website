// Basic Info
var schoolName = "ABC High School";
var totalStudents = 1200;
var currentYear = new Date().getFullYear();

// Display school name & year
document.getElementById("schoolName").textContent =
  "Welcome to " + schoolName;

document.getElementById("year").textContent = currentYear;

// Clubs
var clubs = [
  "Science Club",
  "Sports Club",
  "Debate Club",
  "ICT Club",
  "Cultural Club"
];

function displayClubs() {
  var list = document.getElementById("clubsList");
  list.innerHTML = "";

  clubs.forEach(function (club) {
    var li = document.createElement("li");
    li.textContent = club;
    list.appendChild(li);
  });
}

displayClubs();

// Add Club
document.getElementById("addClubBtn").addEventListener("click", function () {
  var club = document.getElementById("newClub").value.trim();

  if (club !== "") {
    clubs.push(club);
    displayClubs();
    document.getElementById("newClub").value = "";
  }
});

// Delete Club
document.getElementById("deleteClubBtn").addEventListener("click", function () {
  if (clubs.length > 0) {
    clubs.pop();
    displayClubs();
  }
});

// Admission Eligibility
function calculateAge() {
  var birthYear = Number(document.getElementById("birthYear").value);
  var age = currentYear - birthYear;

  if (age < 5) {
    document.getElementById("result").textContent =
      "Not Eligible for Admission";
  } else {
    document.getElementById("result").textContent =
      "Eligible for Admission";
  }

  var name = document.getElementById("studentName").value.trim();

  document.getElementById("processedName").textContent =
    "Name: " + name.toUpperCase() + " | Length: " + name.length;
}

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var password = document.getElementById("password").value;
  var confirmPassword = document.getElementById("confirmPassword").value;
  var message = document.getElementById("message").value.trim();

  var error = document.getElementById("error");

  if (!name || !email || !phone || !password || !confirmPassword || !message) {
    error.textContent = "Please fill all fields.";
    error.style.color = "red";
    return;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    error.textContent = "Invalid Email.";
    return;
  }

  if (!/^\d{11}$/.test(phone)) {
    error.textContent = "Phone must be 11 digits.";
    return;
  }

  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return;
  }

  if (password !== confirmPassword) {
    error.textContent = "Passwords do not match.";
    return;
  }

  error.style.color = "green";
  error.textContent = "Form Submitted Successfully!";
});

// Clear Form
function clearForm() {
  document.getElementById("error").textContent = "";
}

// Theme Toggle
function changeTheme() {
  document.body.classList.toggle("dark");
}