const quizQuestions = [
    {question: "Total number of vowles in English alphabet", answer: "5"},
    {question: "In which direction does the sun rise?", answer: "east"},
    {question: "What is the national animal of India?", answer: "tiger"},
    {question: "What is the largest ocean on Earth?", answer: "pacific"},
    {question: "What is the capital city of India", answer: "delhi"},
]

let score = 0

const userAns1 = prompt(quizQuestions[0].question)
if (userAns1.toLowerCase().trim() == quizQuestions[0].answer){
    alert("Correct Answer")
    score += 1
}
else{
    alert("Wrong Answer")
}

const userAns2 = prompt(quizQuestions[1].question)
if (userAns2.toLowerCase().trim() == quizQuestions[1].answer){
    alert("Correct Answer")
    score += 1
}
else{
    alert("Wrong Answer")
}

const userAns3 = prompt(quizQuestions[2].question)
if (userAns3.toLowerCase().trim() == quizQuestions[2].answer){
    alert("Correct Answer")
    score += 1
}
else{
    alert("Wrong Answer")
}

const userAns4 = prompt(quizQuestions[3].question)
if (userAns4.toLowerCase().trim() == quizQuestions[3].answer){
    alert("Correct Answer")
    score += 1
}
else{
    alert("Wrong Answer")
}

const userAns5 = prompt(quizQuestions[4].question)
if (userAns5.toLowerCase().trim() == quizQuestions[4].answer){
    alert("Correct Answer")
    score += 1
}
else{
    alert("Wrong Answer")
}

alert("Your final score "+score+"/5")
