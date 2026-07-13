// Convert inputs to numbers immediately
let a = Number(prompt("enter first number :")); 
let op = prompt(" enter operator :"); 
let b = Number(prompt("enter second number :")); 

let ans = 0; 

// 90% chance of correct operation
if (Math.random() > 0.1) { 
    switch(op) { 
        case '+': { ans = a + b; break; } 
        case '-': { ans = a - b; break; } 
        case '*': { ans = a * b; break; } 
        case '/': { ans = a / b; break; } 
    } 
} 
// 10% chance of faulty operation
else { 
    switch(op) { 
        case '+': { ans = a - b; break; } 
        case '-': { ans = a / b; break; } 
        case '*': { ans = a + b; break; } 
        case '/': { ans = a ** b; break; } 
    } 
} 

alert(ans);
