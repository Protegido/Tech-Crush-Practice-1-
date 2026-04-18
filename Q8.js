function gradeScore(score) {
    if (score >= 70 && score <= 100) {
        console.log(`${score}: A`);
    }
    else if (score >= 60 && score < 70){
        console.log(`${score}: B`);
    }
    else if (score >= 50 && score < 60){
        console.log(`${score}: C`);
    }
    else if (score >= 40 && score < 50){
        console.log(`${score}: D`);
    }
    else if (score >= 0 && score < 40){
        console.log(`${score}: F`);
    }
    else{
        console.log("Score is invalid"); // added by me incase of negative number or number greater than 100
    }
};

gradeScore(85);
gradeScore(62);
gradeScore(45);
gradeScore(30);
gradeScore(101); // to test the else statement
gradeScore(-3); // to test the else statement