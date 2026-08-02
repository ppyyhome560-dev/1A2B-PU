let answer="";


function createAnswer(){

let nums=[];

while(nums.length<4){

let n=Math.floor(Math.random()*10);

if(!nums.includes(n)){

nums.push(n);

}

}

answer=nums.join("");

}


createAnswer();



function checkGuess(){

let guess=document.getElementById("guess").value;

let A=0;
let B=0;


for(let i=0;i<4;i++){

if(guess[i]==answer[i]){

A++;

}

else if(answer.includes(guess[i])){

B++;

}

}


document.getElementById("history").innerHTML +=
"<p>"+guess+" → "+A+"A"+B+"B</p>";


if(A==4){

document.getElementById("result").innerHTML=
"🎉 答對了！";

}

}



function restart(){

createAnswer();

document.getElementById("history").innerHTML=
"<h3>猜測紀錄</h3>";

}