var users = [];
var editIndex = -1;

document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  saveData();
});

function saveData() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var pass = document.getElementById("pass").value;
  var date = document.getElementById("date").value;
  var address = document.getElementById("address").value;
  var mobile = document.getElementById("mobile").value;

  if (
    name === "" ||
    email === "" ||
    pass === "" ||
    date === "" ||
    address === "" ||
    mobile === ""
  ) {
    alert("All fields required");
    return;
  }

  if (editIndex === -1) {
    var obj = {
      name: name,
      email: email,
      pass: pass,
      date: date,
      address: address,
      mobile: mobile,
    };
    users[users.length] = obj; 
  } else {
    users[editIndex].name = name;
    users[editIndex].email = email;
    users[editIndex].pass = pass;
    users[editIndex].date = date;
    users[editIndex].address = address;
    users[editIndex].mobile = mobile;
    editIndex = -1;
  }

  clearForm();
  showTable();
}

function showTable() {
  var rows = "";

  for (var i = 0; i < users.length; i++) {
    rows += "<tr>";
    rows += "<td>" + users[i].name + "</td>";
    rows += "<td>" + users[i].email + "</td>";
    rows += "<td>" + users[i].pass + "</td>";
    rows += "<td>" + users[i].date + "</td>";
    rows += "<td>" + users[i].address + "</td>";
    rows += "<td>" + users[i].mobile + "</td>";
    rows +=
      "<td><button class='btn edit-btn' onclick='editData(" +
      i +
      ")'>Edit</button></td>";
    rows +=
      "<td><button class='btn delete-btn' onclick='deleteData(" +
      i +
      ")'>Delete</button></td>";
  }

  document.getElementById("tableBody").innerHTML = rows;
}

function editData(index) {
  document.getElementById("name").value = users[index].name;
  document.getElementById("email").value = users[index].email;
  document.getElementById("pass").value = users[index].pass;
  document.getElementById("date").value = users[index].date;
  document.getElementById("address").value = users[index].address;
  document.getElementById("mobile").value = users[index].mobile;

  editIndex = index;
}

function deleteData(index) {
  var result = confirm("Are you sure you want to delete this data?");

  if (result) { 
    for (var i = index; i < users.length - 1; i++) {
      users[i] = users[i + 1];
    }
    users.length = users.length - 1;
    showTable();
  }
}


function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("pass").value = "";
  document.getElementById("date").value = "";
  document.getElementById("address").value = "";
  document.getElementById("mobile").value = "";
}
