let students={
    name: "zain",
    age: 20,
    grade: "B+"
}
students.grade="A+";

students.subject="math";
console.log(students.grade);
console.log(students.subject);

let person = {
    name: "Zara",
    age: 22,
    city: "Karachi"
  };

  for(let key in person){
    console.log(key + ":" + person[key]);
  }

  let student=[
    {name:"zain", age:21, roll_no: 101},
    {name:"moeez", age:10, roll_no: 102},
    {name:"Azib", age:17, roll_no: 103}
  ]

  console.log(student[1].roll_no);

  function manipulateDOM(){
    let msg=document.getElementById("title");
    msg.innertext="DOM mastered";

    let para=document.getElementsByTagName("p");
    para.style.color="green";
    para.style.fontsize="18px";
  }