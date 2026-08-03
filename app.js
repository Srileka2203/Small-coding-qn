const readlin = require("readline");
const r = readlin.createInterface({
    input: process.stdin,
    output: process.stdout
})

r.question("Enter a String: ", function palindrome(str) {

let temp ="";
for(let i=str.length-1; i>=0; i--){
   temp += str.charAt(i); 
}
if(temp === str){
    console.log(`${str} is Palindrome`);
}
else{
     console.log("Not Palindrome");
}
r.close();
})


r.question("Enter a temperature: ", (temp)=>{
r.question("enter unit: ", function changeTemp(unit){
    if(unit.toUpperCase() === "C" && temp >= 0){
        let fahrenheit = (temp * 9/5) + 32;
        console.log(`Fahrenheit: ${fahrenheit} F`);
    }
    else if(unit.toUpperCase() === "F" && temp >= 32){
        let celsius = (temp -32) * 5/9;
        console.log(`Celsius: ${celsius} C`);
    }
    else{
        console.log("Invalid Unit");
    }
    r.close();
});

});


r.question("Enter operation: ", (operation)=>{

    r.question("Enter val: ", function numbers(val){
        let values = val.split(" ");
        let res = Number(values[0]);
        for(let i=1; i<values.length; i++){
      if(operation === "+"){
        res += Number(values[i]);
      }
      else if(operation === "-"){
          res -= Number(values[i]);
      }
      else if(operation === "*"){
          res *= Number(values[i]);
      }
      else if(operation === "/"){
          res /= Number(values[i]);
      }
      
        }
        console.log(res);
      r.close();
        
    })

})



