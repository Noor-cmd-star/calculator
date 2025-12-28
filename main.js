document.addEventListener('DOMContentLoaded' , () =>{


    let result = document.querySelector(".res");
    let buttons = document.querySelectorAll(".btn");

    let currentInput = "" ; 
    let operator = null ;
    let firstOperand = "" ; 
    let secondOperand  = "" ; 

    buttons.forEach((button)=>{
        button.addEventListener("click" , () =>{
            const value = button.getAttribute("data-value");
            if(value === "C"){
                // delete EveryThing
                currentInput = "" ;
                operator = null ; 
                firstOperand = "" ; 
                secondOperand = "" ;
                result.value = "" ;
            }else if(value === "del"){
                currentInput = currentInput.slice( 0 , -1);
                result.value = currentInput ; 
            }
            else if(value === "="){
                if(firstOperand && currentInput && operator){
                    secondOperand = currentInput ;
                    const Final_result = calculate(firstOperand , secondOperand , operator);
                    result.value = Final_result;
                    currentInput = result ; 
                    operator = null;
                    firstOperand = "";
                    secondOperand = "";
                }
            }
            else if(["+" , "-" , "*" , "/"] .includes(value)){
                if(currentInput){
                    operator = value ;
                    firstOperand = currentInput ; 
                    currentInput = "" ;
                }
            }
            else{
                currentInput += value;
                result.value = currentInput ;
            }
        })
    })
    function calculate(firstNum , secondNum , operator){
        firstNum = Number(firstNum);
        secondNum = Number(secondNum);
        switch(operator){
            case  "+" :
                return firstNum + secondNum;
            case "-" :
                return firstNum - secondNum ;
            case  "*" :
                return firstNum * secondNum;
            case "/" :
                return firstNum / secondNum ;
            default :
                return 0;
        }
    }
}) 

