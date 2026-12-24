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

