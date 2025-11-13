const count = document.getElementById('count');
const btnMinus = document.getElementById('btnMinus');
const btnPlus = document.getElementById('btnPlus');
const reset = document.getElementById('reset');

btnMinus.addEventListener('click',function(){
  const countValue = parseInt(count.innerText);
  //  console.log(countValue);
   count.innerText = countValue - 1;
})
btnPlus.addEventListener('click',function(){
  const countValue = parseInt(count.innerText);
  //  console.log(countValue);
   count.innerText = countValue + 1;
})
reset.addEventListener('click',function(){
  
   count.innerText = 0 ;
})