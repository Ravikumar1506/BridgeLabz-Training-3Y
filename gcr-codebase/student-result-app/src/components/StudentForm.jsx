import { useState } from "react";

// Used for both Add (student is null) and Edit (student is filled in).
function StudentForm({ student, onSave, onCancel }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? student.marks : "");
  const [grade, setGrade] = useState(student ? student.grade : "");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !section.trim() || marks === "" || !grade.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    onSave({
      name: name.trim(),
      section: section.trim(),
      marks: Number(marks),
      grade: grade.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{student ? "Edit Student" : "Add Student"}</h2>

      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <label>
        Section
        <input value={section} onChange={(e) => setSection(e.target.value)} />
      </label>

      <label>
        Marks
        <input
          type="number"
          min="0"
          max="100"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />
      </label>

      <label>
        Grade
        <input value={grade} onChange={(e) => setGrade(e.target.value)} />
      </label>

      <div className="toolbar">
        <button type="submit">{student ? "Save Changes" : "Add Student"}</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
