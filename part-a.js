//א1
function capitalize(word) {
  // להחזיר את המילה עם אות ראשונה גדולה: "hello" -> "Hello"
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function reverseText(text) {
  // להחזיר את הטקסט הפוך: "shalom" -> "molahs"
    let result = "";
    for (let letter of text) {
        result = letter + result;
    }
    return result;
}   

function getUserName(email) {
  // להחזיר את החלק שלפני ה-@: "Rachel.Cohen@Mail.com" -> "rachel.cohen"
    let position = email.indexOf("@");
    return email.slice(0, position).toLowerCase();
}  
console.log(capitalize("hello"));
console.log(reverseText("shalom"));
console.log(getUserName("Rachel.Cohen@Mail.com"));

//א2
function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
let highest = 0;
let lowest = 7;
let sum = 0;
for (let i = 0; i < 5; i++) {
    let roll = randomBetween(1, 6);

    console.log(roll);

    highest = Math.max(highest, roll);
    lowest = Math.min(lowest, roll);

    sum += roll;
}
let average = Math.round((sum / 5) * 100) / 100;