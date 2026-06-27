let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = null;

const nameInput = document.getElementById("inp-name");
const ageInput = document.getElementById("inp-age");
const emailInput = document.getElementById("inp-email");

const btn = document.getElementById("btn-submit");
const table = document.getElementById("users-table");
const emptyState = document.getElementById("empty-state");
const messageBox = document.getElementById("message");
const messageText = document.getElementById("message-msg");
function showMessage(text, type = "success") {
  messageText.textContent = text;
  messageBox.classList.add("show");

  setTimeout(() => {
    messageBox.classList.remove("show");
  }, 2000);
}

function save() {
  localStorage.setItem("users", JSON.stringify(users));
}

function validate() {
  let valid = true;

  const nameError = document.getElementById("err-name");
  const ageError = document.getElementById("err-age");
  const emailError = document.getElementById("err-email");

  // reset
  [nameInput, ageInput, emailInput].forEach(i => i.classList.remove("error"));
  [nameError, ageError, emailError].forEach(e => {
    e.textContent = "";
    e.classList.add("hidden");
  });

  const name = nameInput.value.trim();
  const age = Number(ageInput.value);
  const email = emailInput.value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (name.length < 3) {
    nameInput.classList.add("error");
    nameError.textContent = "الاسم لازم يكون 3 حروف على الأقل";
    nameError.classList.remove("hidden");
    valid = false;
  }

  if (!age || age < 2 || age > 120) {
    ageInput.classList.add("error");
    ageError.textContent = "العمر لازم يكون أكبر من 1 وأقل أو يساوي 120";
    ageError.classList.remove("hidden");
    valid = false;
  }

  if (!emailRegex.test(email)) {
    emailInput.classList.add("error");
    emailError.textContent = "ادخل ايميل صحيح (example@mail.com)";
    emailError.classList.remove("hidden");
    valid = false;
  }

  return valid;
}
function render() {
  table.innerHTML = "";

  if (users.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  users.forEach((user, index) => {
    table.innerHTML += `
      <tr class="border-b border-slate-700">
        <td class="px-4 py-3 text-slate-300">${index + 1}</td>
        <td class="px-4 py-3 text-slate-200">${user.name}</td>
        <td class="px-4 py-3 text-slate-200">${user.email}</td>
        <td class="px-4 py-3 text-slate-200">${user.age}</td>
        <td class="px-4 py-3">
    <div class="flex flex-col sm:flex-row gap-2 justify-center">
        <button
            onclick="editUser(${index})"
            class="bg-yellow-200 hover:bg-yellow-500 text-slate-900 px-3 py-1 rounded-lg text-sm font-medium transition duration-300">
            Edit
        </button>

        <button
            onclick="deleteUser(${index})"
            class="bg-red-300 hover:bg-red-500 text-slate-900 px-3 py-1 rounded-lg text-sm font-medium transition duration-300">
            Delete
        </button>
    </div>
</td>
      </tr>
    `;
  });
}

btn.addEventListener("click", function () {
  if (!validate()) {
    showMessage("Invalid input data", "error");
    return;
  }

  const user = {
    name: nameInput.value.trim(),
    age: ageInput.value,
    email: emailInput.value.trim()
  };

  if (editIndex === null) {
    users.push(user);
    showMessage("User created successfully");
  } else {
    users[editIndex] = user;
    showMessage("User updated successfully");
    editIndex = null;
    btn.textContent = "Create User";
  }

  save();
  render();

  nameInput.value = "";
  ageInput.value = "";
  emailInput.value = "";
});

function deleteUser(index) {
  if (confirm("Delete this user?")) {
    users.splice(index, 1);
    save();
    render();
    showMessage("User deleted");
  }
}

function editUser(index) {
  const user = users[index];

  nameInput.value = user.name;
  ageInput.value = user.age;
  emailInput.value = user.email;

  editIndex = index;
  btn.textContent = "Update User";
}
render();