const db = require('./db');

const Query = {
  test: () => 'Test Success, GraphQL server is up & running !!',

  students: () => db.students.list(),
  colleges: () => db.colleges.list(),

  studentById: (parent, { id }) => db.students.get(id),
  collegeById: (parent, { id }) => db.colleges.get(id)
};

// Relations
const Student = {
  college: (student) => db.colleges.get(student.collegeId)
};

const College = {
  students: (college) =>
    db.students.list().filter((student) => student.collegeId === college.id)
};

module.exports = { Query, Student, College };