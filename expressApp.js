import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

const students = [
  { id: 1, name: "Aarav Mehta", department: "CSE", city: "Delhi", marks: 78, attendance: 85 },
  { id: 2, name: "Neha Singh", department: "IT", city: "Noida", marks: 91, attendance: 92 },
  { id: 3, name: "Rohan Gupta", department: "CSE", city: "Gurugram", marks: 54, attendance: 60 },
];

const requiredFields = ["id", "name", "department", "city", "marks", "attendance"];

const isValidMarks = (marks) => typeof marks === "number" && marks >= 0 && marks <= 100;
const findIndexById = (id) => students.findIndex((student) => student.id === Number(id));
const notFound = (res) => res.status(404).json({ message: "Student not found" });

// Q1: HTML responses
app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to the Computer Science Department</h1>");
});

app.get("/about", (req, res) => {
  res.status(200).send("<h1>ABC College</h1><p>Office timings: Monday to Friday, 9 AM to 5 PM</p>");
});

// Q2: JSON responses
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// Must be defined before /students/:id
app.get("/students/count", (req, res) => {
  res.status(200).json({ total: students.length });
});

app.get("/students/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return notFound(res);
  res.status(200).json(students[index]);
});

// Q3: Add, update, delete
app.post("/students", (req, res) => {
  const body = req.body ?? {};
  const isMissing = requiredFields.some((field) => body[field] === undefined || body[field] === "");

  if (isMissing) {
    return res.status(400).json({ message: "All fields are required" });
  }
  if (!isValidMarks(body.marks)) {
    return res.status(400).json({ message: "Marks must be a number between 0 and 100" });
  }
  if (findIndexById(body.id) !== -1) {
    return res.status(409).json({ message: "Student id already exists" });
  }

  const { name, department, city, marks, attendance } = body;
  const student = { id: Number(body.id), name, department, city, marks, attendance };
  students.push(student);
  res.status(201).json({ message: "Student added successfully", student });
});

app.put("/students/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return notFound(res);

  const body = req.body ?? {};
  if (body.marks !== undefined && !isValidMarks(body.marks)) {
    return res.status(400).json({ message: "Marks must be a number between 0 and 100" });
  }

  students[index] = { ...students[index], ...body, id: students[index].id };
  res.status(200).json({ message: "Student updated successfully", student: students[index] });
});

app.delete("/students/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) return notFound(res);

  const [student] = students.splice(index, 1);
  res.status(200).json({ message: "Student deleted successfully", student });
});

// Q4: Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Q4: Error handling
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});