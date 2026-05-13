// Part 1: Fizz Buzz

// for (let i = 1; i <= 100; i++) {

//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("Fizz Buzz");
//     }

//     else if (i % 3 === 0) {
//         console.log("Fizz");
//     }

//     else if (i %5 === 0) {
//         console.log("Buzz");
//     }

//     else {
//         console.log(i);
//     }
// }

// Part 2: Prime Time

// let n = 23;
// for (n = 24; n > 23; n++){
    
//     for(i = 2; i < n; i++){
//         if(n % i === 0){
//             break;
//         }
//     }

//     if (i === n) {
//         console.log(n);
//         break;
//     }

// }

// Part 3: Feeling Loopy

let str = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
let cell1 = "";
let cell2 = "";
let cell3 = "";
let cell4 = "";
let currentCell = 1

// For loop to iterate through sting
for (let i = 0; i < str.length; i++){

    if(str[i] === ","){
        currentCell++;
    }

    else if (str[i] === "\n"){
        console.log(cell1, cell2, cell3, cell4);

        cell1 = "";
        cell2 = "";
        cell3 = "";
        cell4 = "";
        currentCell = 1;
    }

    else{

        if (currentCell === 1){
            cell1 += str[i];
        }

        else if (currentCell === 2){
            cell2 += str[i];
        }

        else if (currentCell === 3){
            cell3 += str[i];
        }

        else if (currentCell === 4){
            cell4 += str[i];
        }
    }
}

console.log(cell1, cell2, cell3, cell4);
console.log(cell1);
console.log(cell2);
console.log(cell3);
console.log(cell4);