let result = "5" - 2; /* Implicit conversion from string to number */
console.log("The result is: " + result);

let isValid = Boolean("false"); /*explicit conversion to boolean*/
    if (isValid) {
        console.log("This is valid!");
}

let age = "25";
let totalAge = Number(age) + 5; /* Convert age to a number before adding */
console.log("Total Age: " + totalAge);

let productName = "Creepy Doll";
let inventoryNumber = 6789;
let stockID = String(inventoryNumber); /*explicit conversion to string*/
console.log("In stock: " + productName + " " + stockID);

let doll = "Barbie";
let price = 30;
console.log(doll * price);


let bubblesAmount = "5";
let wandNumber = 2;
let bubblesCreated = (bubblesAmount * wandNumber);
console.log("Fairies created " + bubblesCreated + " " + "bubbles!");




