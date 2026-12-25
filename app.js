const API_BASE = JPDB_CONFIG.BASE_URL;


const fields = {
rollNo: document.getElementById("rollNo"),
fullName: document.getElementById("fullName"),
studentClass: document.getElementById("studentClass"),
birthDate: document.getElementById("birthDate"),
address: document.getElementById("address"),
enrollmentDate: document.getElementById("enrollmentDate")
};

const saveBtn = document.getElementById("saveBtn");
const updateBtn = document.getElementById("updateBtn");
const resetBtn = document.getElementById("resetBtn");
const statusMessage = document.getElementById("statusMessage");

let currentMode = "initial";
let lookupInProgress = false;

function showStatus(message, type = "info") {
statusMessage.textContent = message;
statusMessage.className = type;
}

function setOtherFields(enabled) {
Object.values(fields).slice(1).forEach(field => {
field.disabled = !enabled;
});
}

function resetForm() {
document.getElementById("studentForm").reset();

fields.rollNo.disabled = false;
setOtherFields(false);

saveBtn.disabled = true;
updateBtn.disabled = true;

currentMode = "initial";
lookupInProgress = false;

showStatus("");
fields.rollNo.focus();
}

function getStudentData() {
return {
"Roll-No": fields.rollNo.value.trim(),
"Full-Name": fields.fullName.value.trim(),
"Class": fields.studentClass.value.trim(),
"Birth-Date": fields.birthDate.value,
"Address": fields.address.value.trim(),
"Enrollment-Date": fields.enrollmentDate.value
};
}

function validateForm() {
const data = getStudentData();

for (const [key, value] of Object.entries(data)) {
if (!value) {
showStatus("Please enter " + key + ".", "error");
return false;
}
}

if (data["Birth-Date"] > new Date().toISOString().slice(0, 10)) {
        showStatus("Birth date cannot be in the future.", "error");
        return false;
    }

if (data["Enrollment-Date"] > new Date().toISOString().slice(0, 10)) {
        showStatus("Enrollment date cannot be in the future.", "error");
        return false;
    }

return true;
}

async function callJPDB(endpoint, requestData) {

    const response = await fetch(API_BASE + endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestData)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "HTTP error: " + response.status
        );
    }

    return result;
}

// Search student using primary key
async function searchStudent() {
const rollNo = fields.rollNo.value.trim();

if (!rollNo || lookupInProgress) return;

lookupInProgress = true;
saveBtn.disabled = true;
updateBtn.disabled = true;

showStatus("Searching student record...", "info");

try {
const result = await callJPDB("/api/irl", {
cmd: "GET_BY_KEY",
dbName: JPDB_CONFIG.DB_NAME,
rel: JPDB_CONFIG.REL_NAME,
jsonStr: {
"Roll-No": rollNo
}
});

if (result.status === 200 && result.data) {
const student = result.data.record || result.data;

fields.fullName.value = student["Full-Name"] || "";
fields.studentClass.value = student["Class"] || "";
fields.birthDate.value = student["Birth-Date"] || "";
fields.address.value = student["Address"] || "";
fields.enrollmentDate.value = student["Enrollment-Date"] || "";

fields.rollNo.disabled = true;
setOtherFields(true);

currentMode = "update";
updateBtn.disabled = false;
saveBtn.disabled = true;

showStatus("Existing student found. You can update the details.", "success");
} else if (result.status === 400) {
fields.rollNo.disabled = false;
setOtherFields(true);

currentMode = "insert";
saveBtn.disabled = false;
updateBtn.disabled = true;

showStatus("New Roll Number. Enter student details.", "info");
} else {
throw new Error(result.message || "Unable to search student.");
}

} catch (error) {
showStatus("Search failed: " + error.message, "error");
} finally {
lookupInProgress = false;
const nextField = currentMode === "initial"
? fields.rollNo
: fields.fullName;
nextField.focus();
}
}

// Save new student
async function saveStudent() {
if (currentMode !== "insert" || !validateForm()) return;

saveBtn.disabled = true;
showStatus("Saving student record...", "info");

try {
const result = await callJPDB("/api/iml", {
cmd: "SET",
dbName: JPDB_CONFIG.DB_NAME,
rel: JPDB_CONFIG.REL_NAME,
type: "PUT",
primaryKey: "Roll-No",
jsonStr: getStudentData()
});

if (result.status === 200) {
alert("Student enrolled successfully!");
resetForm();
} else {
throw new Error(result.message || "Save failed.");
}

} catch (error) {
showStatus("Save failed: " + error.message, "error");
saveBtn.disabled = false;
}
}

// Update existing student
async function updateStudent() {
if (currentMode !== "update" || !validateForm()) return;

updateBtn.disabled = true;
showStatus("Updating student record...", "info");

try {
const result = await callJPDB("/api/iml", {
cmd: "SET",
dbName: JPDB_CONFIG.DB_NAME,
rel: JPDB_CONFIG.REL_NAME,
type: "UPDATE",
primaryKey: "Roll-No",
jsonStr: getStudentData()
});

if (result.status === 200) {
alert("Student record updated successfully!");
resetForm();
} else {
throw new Error(result.message || "Update failed.");
}

} catch (error) {
showStatus("Update failed: " + error.message, "error");
updateBtn.disabled = false;
}
}

// Event listeners
// Search when Roll Number field loses focus
fields.rollNo.addEventListener("change", searchStudent);

// Search when Enter key is pressed
fields.rollNo.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        searchStudent();
    }
});

saveBtn.addEventListener("click", saveStudent);
updateBtn.addEventListener("click", updateStudent);
resetBtn.addEventListener("click", resetForm);

// Initial form state
resetForm();