// //html->js
let count=0;
// const number = document.getElementById('num');
// const addButton = document.getElementById('add');

// //숫자 증가하자
// addButton.addEventListener('click', function(){
//     count++;
//     //숫자 표시하자
//     number.textContent =count;
// })

//--선생님 코드
//html->js
// let count=0;
//const resultH1=document.querySelectorAll("h1")[0];
// const resultH1= document.getElementsByTagName("h1")[0];
// const plusButton = document.getElementsByTagName("button")[0];

const resultH1=document.getElementById("result");
const plusButton = document.getElementsByClassName("plusBtn")[0];
const plus2Button = document.getElementById("plus2Btn");
const minusBtn = document.getElementById("minusBtn");


// plusButton.addEventListener('click', ()=>{
//     //숫자 증가하자
//     count++;
//     //숫자 표시하자
//     resultH1.innerHTML=count;
// });
// plusButton.onclick=()=>{
//     //숫자 증가하자
//     count++;
//     //숫자 표시하자
//     resultH1.innerHTML=count;
// };
    
function plus(number=1){
     //숫자 증가하자
    count+=number;
    //숫자 표시하자
    resultH1.innerHTML=count;
}




    

// (함수정의)();
// (함수정의(){

// })()