const buttons = document.querySelectorAll(`button`);
const display = document.getElementById(`display`);
let isResult = false;

buttons.forEach(button => {
    button.addEventListener(`click`, () =>{
        const value = button.textContent;
        const lastChar = display.value ? display.value[display.value.length - 1] : '';

        if(value === 'C'){
            display.value = '';
            isResult = false;

        } else if(value === '=' && !['+', '-', '*', '/'].includes(lastChar)){

           if(display.value !== ''){

              try{
                display.value = eval(display.value);
                isResult = true;
              } catch {
                display.value = 'Error';
                isResult = false;
           }

        }

    } else {

      if(isResult && !['+', '-', '*', '/'].includes(value)) {
        display.value = '';
        isResult = false;
      }

      if (['+', '-', '*', '/'].includes(value)) {
        if (display.value === '' || ['+', '-', '*', '/'].includes(lastChar)) {
          return;
        }
      }
      display.value += value;
    }
  });
});