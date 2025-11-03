// Accept marks of 3 subjects for 5 students using nested loops and display each student’s average and result (Pass/Fail).

for(let student = 1; student <= 5; student++){
    let total = 0;
    for(let subject = 1; subject <=3; subject++){
        let mark = Number(prompt(`Enter Student ${student},Subject :${subject} Mark`));
        total += mark;
    }
    let average = total/3;
    console.log(`Student : ${student},Avrage: ${average}`);
    if (average <= 50) {
        console.log('Fail');
    } else {
        console.log('Pass');
    }
}