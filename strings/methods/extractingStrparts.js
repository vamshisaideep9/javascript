let text = "Apple, Banana, Kiwi";
let part = text.slice(7,13);

console.log(part);


let sub = text.substring(7,13);
console.log(sub);


let sub2 = text.substr(7);
console.log(sub2);

let upper = text.toUpperCase();
console.log(upper);

let lower = text.toLowerCase();
console.log(lower);


let wellformed = text.isWellFormed();
console.log(wellformed);

let text2 = "Hello World \uD800";
let result2 = text2.toWellFormed();

console.log(result2);



let text3 = "    Hello world   "
console.log(text3.trim());

console.log(text3.trimStart());

console.log(text3.trimEnd());


let text4 = "Hello world!";
let result4 = text4.repeat(2);
console.log(result4);

let text5 = "Please visit Microsoft!";
let newText = text5.replace("Microsoft", "W3Schools");
console.log(newText);