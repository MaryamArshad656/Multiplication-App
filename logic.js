let score = document.getElementById('score');

let question = document.getElementById('question');

let input = document.getElementById('input');

let msg = document.getElementById('msg');

let userScore = 0;

let num1 = Math.floor(Math.random() * 10) + 1;
let num2 = Math.floor(Math.random() * 10) + 1;

question.innerText = `What is ${num1} X ${num2} ?`;

let btn = document.getElementById('submit-btn');

btn.addEventListener('click', function() {

    let inputVal = +input.value;
    let correctAns = num1 * num2;

    if(inputVal === correctAns){
        userScore++;
        msg.innerText = `Correct ✅! ${num1} x ${num2} = ${correctAns}`;
    }else{
        userScore--;
        msg.innerText = `Wrong ❌! The correct answer is ${correctAns}`;
    }

    if(inputVal == ''){
      msg.innerText = 'Enter the answer'
    }

    score.innerText = `Score: ${userScore}`;

    // Generate NEW question AFTER checking
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;

    question.innerText = `What is ${num1} X ${num2} ?`;

    input.value = "";
});