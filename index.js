const fs = require("fs");

// Hello World
fs.writeFile("greet.txt", "Hello, Node.js!", (err) => {
    if (err) throw err;
});

// Read & Log
fs.readFile("greet.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log(data);
});

// Check Existence
fs.access("data.json", fs.constants.F_OK, (err) => {
    if (err) console.log("data.json not found");
    else console.log("data.json exists");
});

// Append Data
fs.appendFile("log.txt", new Date().toString() + "\n", (err) => {
    if (err) throw err;
});

// Rename File
fs.rename("old_name.txt", "new_name.txt", (err) => {
    if (err) console.log("Can't rename");
});

// Delete File
fs.unlink("temp.txt", (err) => {
    if (err) console.log("Can't delete");
});

// Create Folder
fs.mkdir("test_folder", (err) => {
    if (err) console.log("Folder exists");
});

// List Files
fs.readdir(".", (err, files) => {
    if (err) throw err;
    console.log(files);
});

// Copy File
fs.copyFile("source.txt", "destination.txt", (err) => {
    if (err) console.log("Can't copy");
});

// File Info
fs.stat("greet.txt", (err, stats) => {
    if (err) console.log("Can't get info");
    else {
        console.log("Size:", stats.size);
        console.log("Created:", stats.birthtime);
    }
});

// Remove Folder
fs.rmdir("test_folder", (err) => {
    if (err) console.log("Can't remove folder");
});

// Sync vs Async
const dataSync = fs.readFileSync("greet.txt", "utf8");
console.log(dataSync);

fs.readFile("greet.txt", "utf8", (err, dataAsync) => {
    if (err) throw err;
    console.log(dataAsync);
});

// Write JSON
const obj = { name: "Ani", age: 15 };
fs.writeFile("data.json", JSON.stringify(obj, null, 2), (err) => {
    if (err) throw err;
});

// Read JSON
fs.readFile("data.json", "utf8", (err, dataJson) => {
    if (err) throw err;
    const obj = JSON.parse(dataJson);
    console.log(obj.name);
});

// Recursive Mkdir
fs.mkdir("logs/2026/march", { recursive: true }, (err) => {
    if (err) console.log("Can't make folders");
});