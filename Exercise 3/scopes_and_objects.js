// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  let localCount = 10;
  console.log("Inside demonstrateLocalScope - localCount:", localCount);
  console.log("Inside demonstrateLocalScope - globalCount:", globalCount);
}

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
  globalCount += 5;
  console.log("Inside modifyVariables - globalCount:", globalCount);

  try {
    localCount += 5;
  } catch (error) {
    console.log("Cannot modify localCount outside its scope",error.message);
  }
}

demonstrateLocalScope();
modifyVariables();
console.log("Global scope - final globalCount:", globalCount);

// TODO: Create a Student constructor function
function Student(name, age, course) {
  this.name = name;
  this.age = age;
  this.course = course;
  this.introduce = function () {
    return `Hi, I'm ${this.name}, ${this.age} years old, enrolled in ${this.course}.`;
  };
}

// TODO: Create several student instances
const student1 = new Student("Tau-Ha", 19, "Front-End Web Development");
const student2 = new Student("Nadia", 19, "Front-End Web Development");
const student3 = new Student("Kauthar", 25, "Front-End Web Development");

console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce());

// TODO: Create an object literal with nested properties
const courseDetails = {
  academy: "Life Choices Academy",
  module: "Module 1 - Front-End Web Development",
  topic: "JavaScript - Scope and Objects",
  instructor: {
    name: "Matthew Brown",
    role: "Teacher"
  },
 
};

console.log("Academy:", courseDetails.academy);
console.log("Instructor:", courseDetails.instructor.name);
