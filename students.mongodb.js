// Setup (drop() clears old data so it is safe to rerun)
use("collegeDB");
db.students.drop();
db.students.insertMany([
  { id: 1, name: "Aarav Mehta", department: "CSE", city: "Delhi", marks: 78, attendance: 85 },
  { id: 2, name: "Neha Singh", department: "IT", city: "Noida", marks: 91, attendance: 92 },
  { id: 3, name: "Rohan Gupta", department: "CSE", city: "Gurugram", marks: 54, attendance: 60 },
  { id: 4, name: "Simran Kaur", department: "ECE", city: "Delhi", marks: 67, attendance: 74 },
  { id: 5, name: "Vikram Rao", department: "IT", city: "Delhi", marks: 45, attendance: 55 },
  { id: 6, name: "Isha Jain", department: "ECE", city: "Noida", marks: 88, attendance: 90 }
]);

// Q5: New admission
db.students.insertOne({ id: 7, name: "Kabir Anand", department: "IT", city: "Delhi", marks: 72, attendance: 80 });
db.students.find({ department: "IT" });

// Q6: Marks search
db.students.find({ marks: { $gte: 60, $lte: 90 } }, { _id: 0, name: 1, marks: 1 });

// Q7: Eligible students
db.students.find({ department: { $in: ["CSE", "ECE"] }, attendance: { $gte: 70 } }).sort({ marks: -1 });

// Q8: Grace marks
db.students.updateMany({ department: "IT" }, { $inc: { marks: 5 } });
db.students.updateOne({ id: 2 }, { $addToSet: { skills: "topper" } });
db.students.find({ department: "IT" });

// Q9: End-of-term update
db.students.bulkWrite([
  { insertOne: { document: { id: 8, name: "Ananya Verma", department: "CSE", city: "Delhi", marks: 82, attendance: 88 } } },
  { updateOne: { filter: { id: 3 }, update: { $inc: { marks: 10 } } } },
  { updateOne: { filter: { id: 15 }, update: { $set: { marks: 60 } }, upsert: true } },
  { deleteMany: { attendance: { $lt: 60 } } }
]);
db.students.find();