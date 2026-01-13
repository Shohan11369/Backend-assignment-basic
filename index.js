// how to work
/*
  Task 1: Routing Server
  Routes:
    /       → Homepage
    /about  → About Us
    *       → 404 Not Found
*/

import express from "express";
const app = express();

const PORT = 3000;

// home route
app.get("/", (req, res) => {
  res.send("Welcome to the homepage.Thanks for coming here");
});

// about route 
app.get("/about", (req, res) => {
  res.send("This is about section.");
});

// 404 route when api did't fond
app.use((req, res) => {
  res.status(404).json({
    message: "404 Not found this one",
    error: true,
  });
});


// server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
