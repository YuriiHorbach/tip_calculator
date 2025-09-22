//get all elements
const bill_amount = document.querySelector('#bill-amount');
const tip = document.querySelector('#tip');
const calculate_btn = document.querySelector('#calculate-btn');
const output_tip = document.querySelector('#output-tip');
const reset_btn = document.querySelector('#reset-btn');

//logic
function calculate_tip() {
  const bill_amount_value = parseFloat(bill_amount.value);
  const tip_value = parseFloat(tip.value);
  let total_with_tip = undefined;
  if( !isNaN(bill_amount_value) && !isNaN(tip_value)){
    total_with_tip = (bill_amount_value * tip_value / 100) + bill_amount_value;
    output_tip.innerHTML = total_with_tip
  } else {
    alert('Enter valid values in inputs');
  }
}

function reset_values(){
  bill_amount.value = '';
  tip.value = '';
  output_tip.innerHTML = '';
}

function add_push_effect(btnElement) {
  btnElement.classList.add('pressed');

  setTimeout(() => {
    btnElement.classList.remove('pressed');
  }, 300);

  calculate_tip();
}

//events
calculate_btn.addEventListener('click',()=>{
  add_push_effect(calculate_btn);
  calculate_tip();
});

reset_btn.addEventListener('click',()=>{
  add_push_effect(reset_btn);
  reset_values();
});
