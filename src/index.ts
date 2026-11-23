import express = require("express");
const app = express();
const docs = ["the cat sat", "the dog sat", "cat and dog"];

const index = new Map<string, number[]>();

docs.forEach((text, id) => {
  const words = text.split(" ");

  for (const word of words) {
    if (!index.has(word)) {
      index.set(word, []);
    }
    index.get(word)!.push(id);
  }
});

console.log(index);

app.listen(3000);
