function StudentList({ students, onLoad, onAdd, onView, onEdit, onDelete }) {
  return (
    <div>
      <div className="toolbar">
        <button onClick={onLoad}>Load Students</button>
        <button onClick={onAdd}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p className="empty">No students to show. Click "Load Students".</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>{student.grade}</td>
                <td className="actions">
                  <button onClick={() => onView(student)}>View</button>
                  <button onClick={() => onEdit(student)}>Edit</button>
                  <button className="danger" onClick={() => onDelete(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
