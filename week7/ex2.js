const STUDENTS_DATA = [
  { firstName: "Ka", age: 20, lastName: "Yu", batch: 2 },
  { firstName: "La", age: 22, lastName: "Mo", batch: 2 },
  { firstName: "Na", age: 21, lastName: "Ly", batch: 2 },
  { firstName: "Ka", age: 19, lastName: "Houy", batch: 2 }, 
];
  function updateStudentAge(firstName, lastName, batch, newAge){
    const student = STUDENTS_DATA.find(s=>
      s.firstName === firstName &&
      s.lastName === lastName &&
      s.batch === batch
    );

    if(student){
      student.age = newAge;
      console.log("Student updated successfully!");
    }else{
      console.log("Student not found");
    }
  }

  updateStudentAge("Ka", "Yu", 2, 23);
  console.log(updateStudentAge);