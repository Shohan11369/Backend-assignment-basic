// how to work api.js

/*
  Task 3: Book List API
  Route:
    when show root route   → then root route show api not fond
    /api/books → returns JSON of books
*/

import express from "express";
const app = express();
const PORT = 5000;

// sample books array
const books = [
  {
    id: 1,
    title: "Sever side programming",
    author: "F.Scoot ",
  },

  {
    id: 2,
    title: "Javascript Maro thapa",
    author: "Jhaknor Mahabub",
  },
  {
    id: 3,
    title: "Node.js",
    author: "Dr.Shiva ",
  },

  {
    id: 4,
    title: "C++",
    author: "Dr.Munir",
  },
];

// Api route
app.get("/api/books", (req, res) => {
  // content type
  res.setHeader("Content-Type", "application/json");
  //   send JSON response
  res.status(200).send(
    JSON.stringify({
      message: "This is your books",
      data: books,
    })
  );
});

// root route api not fond show
app.use((req, res) => {
  res.status(404).send("Api not fond.Please write  /api/books after 5000");
});

// start api server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
