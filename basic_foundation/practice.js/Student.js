class Student{
    Constructor(fullName,Course,Age) {
       this.fullName = fullName;
       this.Course = Course;
       this.Age = Age;
       
// Method of getDetails()
      this.getSDetails = function () {
    console.log("Student fullName:", this.FullName);
    console.log("Student Course:", this.Course);
    console.log("Student Age:", this.Age);
   
  }
    }
// Method of isAdult()
   isAdult(){
    console.log(this.age>=18);
   }
}

const Student1 = new Student("Vaishnavi", "CSE",21);
const Student2 = new Student("Akhila","ECE",20);

Student1.getSDetails();
Student1.isAdult();

Student2.getSDetails();
Student2.isAdult();

console.log(Student1,Student2);



 






  
