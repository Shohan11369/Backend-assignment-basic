// how to work

/*
  Task 2: File-Based Data Logging
  Steps:
    1. Append current timestamp to log.txt
    2. Read entire log and show to console
*/

import fs from "fs";


// get current time
const timestamp = new Date().toString() + "\n";

// append timestamp to log.txt create a new file 
fs.appendFileSync("log.txt", timestamp);
console.log("timestamp logged");

// read and display history terminal
const data = fs.readFileSync("log.txt", "utf-8");

console.log("....Log history....");
console.log(data);
