const message = "I am learning node.js"

const buffer = Buffer.from(message);

console.log("Original message:",message);

console.log("Buffer:" , buffer);
console.log("Converted message:",buffer.toString());
console.log("Buffer length:", buffer.length);

