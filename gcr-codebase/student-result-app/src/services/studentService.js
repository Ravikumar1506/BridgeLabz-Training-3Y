// All communication with JSON Server lives here.
const BASE_URL = "http://localhost:3001/students";

// READ - get all students
export async function getStudents() {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Could not load students");
  return response.json();
}

// CREATE - add a new student
export async function addStudent(student) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) throw new Error("Could not add student");
  return response.json();
}

// UPDATE - replace an existing student
export async function updateStudent(id, student) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) throw new Error("Could not update student");
  return response.json();
}

// DELETE - remove a student
export async function deleteStudent(id) {
  const response = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Could not delete student");
}
