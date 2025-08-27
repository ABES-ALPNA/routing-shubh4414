console.log("Hello, World! This is Day 1 of the challenge.");
const { subscribe } = require("diagnostics_channel");
const data=require("fs")
data.writeFileSync("Day1.txt","hello how are you")

const readData=data.readFileSync("Day1.txt","utf-8")
console.log(readData);

const data=require("os")
console.log(data.platform());

function sum(a,b){
    return a-b
}
module.exports={
    sum,sub
}

const chalk=require("chalk")
console.log(chalk.blue("Hello, World! This is Day 1 of the challenge."));
console.log(chalk.red("Hello, World! This is Day 1 of the challenge."));



