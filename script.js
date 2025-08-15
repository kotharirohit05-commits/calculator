const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
let currentInput='';

buttons.forEach(button =>{
    button.addEventListener('click', () =>{
        const value = button.textContent;
        if (value === 'C'){
            currentInput = '';
        } else if (value === 'Del') {
            currentInput = currentInput.slice(0,-1);
        } else if (value === '=') {
            try {
                currentInput = eval(currentInput).toString();
            } catch (error) {
                currentInput = 'ERRor'
            }
        }else{
            currentInput += value
        }
        display.value = currentInput;
    })
})