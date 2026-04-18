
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
    else if (score >= 60 && score < 70) 
        return "B";
    else if (score >= 50  && score < 60) 
        return "C";
    else if (score >= 45 && score < 50) 
        return "D";
    else if (score >= 40 && score < 45) 
        return "E";
    else if (score >= 0 && score < 40) 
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