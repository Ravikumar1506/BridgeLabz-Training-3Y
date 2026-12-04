import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list"); // "list" | "form" | "details"

  // READ: runs only when the user clicks "Load Students"
  async function handleLoad() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      alert("Error: " + error.message + ". Is JSON Server running?");
    }
  }

  function handleAddClick() {
    setSelectedStudent(null); // null means "add mode"
    setMode("form");
  }

  function handleEditClick(student) {
    setSelectedStudent(student); // filled means "edit mode"
    setMode("form");
  }

  function handleViewClick(student) {
    setSelectedStudent(student);
    setMode("details");
  }

  function handleBack() {
    setSelectedStudent(null);
    setMode("list");
  }

  // CREATE + UPDATE: runs on form submit
  async function handleSave(formData) {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, formData);
        alert("Student updated! Click 'Load Students' to see the changes.");
      } else {
        await addStudent(formData);
        alert("Student added! Click 'Load Students' to see the changes.");
      }
      handleBack();
    } catch (error) {
      alert("Error: " + error.message);
    }
  }

  // DELETE: runs when the user clicks "Delete"
  async function handleDelete(id) {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      alert("Student deleted! Click 'Load Students' to refresh the list.");
    } catch (error) {
      alert("Error: " + error.message);
    }
  }

  return (
    <div className="container">
      <h1>Student Result App</h1>

      {mode === "list" && (
        <StudentList
          students={students}
          onLoad={handleLoad}
          onAdd={handleAddClick}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      )}

      {mode === "form" && (
        <StudentForm
          key={selectedStudent ? selectedStudent.id : "new"}
          student={selectedStudent}
          onSave={handleSave}
          onCancel={handleBack}
        />
      )}

      {mode === "details" && (
        <StudentDetails student={selectedStudent} onBack={handleBack} />
      )}
    </div>
  );
}

export default App;
