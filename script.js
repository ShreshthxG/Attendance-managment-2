// Each student: { id, name, status }  ->  status: "none" | "present" | "absent"
var students = [];
var nextId = 1;

var nameInput = document.getElementById("studentName");
var listEl = document.getElementById("studentList");
var errorEl = document.getElementById("error");

// Show today's date in the header
function showDate() {
  var today = new Date();
  document.getElementById("today").textContent = today.toDateString();
}

// Add a new student
function addStudent() {
  var name = nameInput.value.trim();

  if (name === "") {
    errorEl.textContent = "Please enter a student name.";
    return;
  }

  var duplicate = students.some(function (s) {
    return s.name.toLowerCase() === name.toLowerCase();
  });
  if (duplicate) {
    errorEl.textContent = "This student is already in the list.";
    return;
  }

  errorEl.textContent = "";
  students.push({ id: nextId++, name: name, status: "none" });
  nameInput.value = "";
  nameInput.focus();
  render();
}

// Mark Present or Absent
function setStatus(id, status) {
  students.forEach(function (s) {
    if (s.id === id) s.status = status;
  });
  render();
}

// Remove a student
function removeStudent(id) {
  students = students.filter(function (s) {
    return s.id !== id;
  });
  render();
}

// Mark every student as present
function markAllPresent() {
  students.forEach(function (s) {
    s.status = "present";
  });
  render();
}

// Clear all attendance marks (students stay in the list)
function resetAttendance() {
  students.forEach(function (s) {
    s.status = "none";
  });
  render();
}

// Calculate and display totals, percentage and message
function updateCounts() {
  var total = students.length;
  var present = students.filter(function (s) { return s.status === "present"; }).length;
  var absent = students.filter(function (s) { return s.status === "absent"; }).length;

  document.getElementById("totalCount").textContent = total;
  document.getElementById("presentCount").textContent = present;
  document.getElementById("absentCount").textContent = absent;

  var percent = total === 0 ? 0 : Math.round((present / total) * 100);
  document.getElementById("percentText").textContent = percent + "%";
  document.getElementById("barFill").style.width = percent + "%";

  var message = document.getElementById("message");
  if (total === 0) {
    message.textContent = "Add students to begin.";
  } else if (present + absent === 0) {
    message.textContent = "Start marking attendance.";
  } else if (percent >= 75) {
    message.textContent = "Great attendance! 🎉";
  } else if (percent >= 50) {
    message.textContent = "Average attendance.";
  } else {
    message.textContent = "Low attendance ⚠️";
  }
}

// Draw the student list
function render() {
  listEl.innerHTML = "";

  if (students.length === 0) {
    listEl.innerHTML = '<li class="empty">No students added yet.</li>';
  }

  students.forEach(function (s) {
    var li = document.createElement("li");

    var name = document.createElement("span");
    name.className = "name";
    name.textContent = s.name;

    var badge = document.createElement("span");
    badge.className = "badge " + s.status;
    badge.textContent = s.status === "none" ? "Not marked" :
                        (s.status === "present" ? "Present" : "Absent");

    var pBtn = document.createElement("button");
    pBtn.className = "btn-p";
    pBtn.textContent = "Present";
    pBtn.onclick = function () { setStatus(s.id, "present"); };

    var aBtn = document.createElement("button");
    aBtn.className = "btn-a";
    aBtn.textContent = "Absent";
    aBtn.onclick = function () { setStatus(s.id, "absent"); };

    var rBtn = document.createElement("button");
    rBtn.className = "btn-r";
    rBtn.textContent = "Remove";
    rBtn.onclick = function () { removeStudent(s.id); };

    li.append(name, badge, pBtn, aBtn, rBtn);
    listEl.appendChild(li);
  });

  updateCounts();
}

// Events
document.getElementById("addBtn").addEventListener("click", addStudent);
document.getElementById("allPresentBtn").addEventListener("click", markAllPresent);
document.getElementById("resetBtn").addEventListener("click", resetAttendance);
nameInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addStudent();
});

showDate();
render();