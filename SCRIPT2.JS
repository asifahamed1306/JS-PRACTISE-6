// ===============================
// 🔹 Task 1: Username Formatter
// ===============================
let inputName = " ASIF AHAMED ";
let formatted = inputName.trim().toUpperCase().replace(/\s+/g, "_");
console.log("Username:", formatted);

// ===============================
// 🔹 Task 2: Email Validator
// ===============================
function validateEmail(email){
  if(email.includes("@") && email.endsWith(".com")){
    return "Valid Email";
  } else {
    return "Invalid Email";
  }
}
console.log(validateEmail("test@gmail.com"));

// ===============================
// 🔹 Task 3: Word Counter
// ===============================
let sentence = "javascript is very powerful language";
let wordCount = sentence.split(" ").length;
console.log("Word Count:", wordCount);

// ===============================
// 🔹 Task 4: Replace Second Word Only
// ===============================
let str = "python python developer";
let words = str.split(" ");
words[1] = "javascript";
console.log(words.join(" "));

// ===============================
// 🔹 Task 5: Password Strength Checker
// ===============================
function checkPassword(pwd){
  let hasUpper = /[A-Z]/.test(pwd);
  let hasLower = /[a-z]/.test(pwd);
  let hasNumber = /[0-9]/.test(pwd);

  if(pwd.length >= 8 && hasUpper && hasLower && hasNumber){
    return "Strong";
  } else {
    return "Weak";
  }
}
console.log(checkPassword("Abc12345"));

// ===============================
// 🔹 Task 6: Reverse String
// ===============================
let text = "hello";
let reversed = text.split("").reverse().join("");
console.log("Reversed:", reversed);

// ===============================
// 🔹 Task 7: Find Day of Birth
// ===============================
function findDay(year, month, day){
  if(month < 1 || month > 12 || day < 1 || day > 31){
    return "Invalid Date";
  }
  let date = new Date(year, month - 1, day);
  let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  return "You were born on " + days[date.getDay()];
}
console.log(findDay(2000, 5, 15));

// ===============================
// 🔹 Task 8: Live Digital Clock
// ===============================
setInterval(()=>{
  let now = new Date();
  console.log(now.toLocaleTimeString());
}, 1000);

// ===============================
// 🔹 Task 9: Date Difference
// ===============================
function dateDiff(d1, d2){
  let date1 = new Date(d1);
  let date2 = new Date(d2);

  let diff = Math.abs(date2 - date1);
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
console.log("Days Difference:", dateDiff("2024-01-01","2024-01-10"));

// ===============================
// 🔹 Task 10: Character Frequency
// ===============================
let input = "javascript";
let freq = {};

for(let char of input){
  freq[char] = (freq[char] || 0) + 1;
}
console.log(freq);