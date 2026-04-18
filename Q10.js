//BONUS: Write a function called summarizeStudent that accepts an array of student objects (each with name and 
//grade). The function should return a new array of strings in this format:
//'Amara graded 88 — Grade: B'
// Use map() to loop the array and build each string. Call gradeScore(student.score) for the grade

const students = [
    {name : "Habeeb", score : 66},
    {name : "Bola", score : 46},
    {name : "Zainab", score : 55},
    {name : "Fatihah", score : 89},
    {name : "Mings", score : 40},
    {name : "Chinyere", score : 25},
    {name : "Mu'adh", score : 100}
];

function gradeScore(score) {
     if (score >= 70 && score <= 100)
        return "A";
    else if (score >= 60) 
        return "B";
    else if (score >= 50) 
        return "C";
    else if (score >= 45) 
        return "D";
    else if (score >= 40) 
        return "E";
    else if (score >= 0) 
        return "F";
    else 
        return "Invalid";
};


function summarizeStudent(students) {
    return students.map(student => {
        return `${student.name} graded ${student.score} - Grade: ${gradeScore(student.score)}`;
    });
}

console.log(summarizeStudent(students));