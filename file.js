let ArraySumm = [];
let summ = 0;
function SumInput(){
  let a = prompt('Введите число', '');
  if (!isFinite(a) || a === null || a === ''){
    for(let i = 0; i < ArraySumm.length; i++){
      summ += +ArraySumm[i];
    }
    alert(summ);
  }else{
    ArraySumm.push(a);
    SumInput();
  }
}

SumInput();