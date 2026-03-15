let students = [
  { id: 1, name: "John" },
  { id: 2, name: "Alice" }
];

exports.getStudents = (req, res) => {
  res.json(students);
};

exports.addStudent = (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
};

exports.deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter(student => student.id !== id);

  res.json({ message: "Student deleted" });
};