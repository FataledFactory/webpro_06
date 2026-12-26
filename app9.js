"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static(__dirname + "/public"));

let games = [
  {
    id: 1,
    name: "Frogs Kitchen",
    genre: "料理・経営",
    progressType: "Location",
    progress: 110
  },
  {
    id: 2,
    name: "Goods Master 3D",
    genre: "整理・パズル",
    progressType: "Level",
    progress: 1000
  },
  {
  id: 3,
  name: "Merge Restyle",
  genre: "パズル・模様替え",
  progressType: "Level",
  progress: 40
},
{
  id: 4,
  name: "出荷ぶた",
  genre: "育成",
  progressType: "周回数",
  progress: 1000
},
{
  id: 5,
  name: "Coin Master Board Adventure",
  genre: "ボード・冒険",
  progressType: "Village",
  progress: 380
}
];

let nextId = Math.max(0, ...games.map((game) => game.id)) + 1;

app.get("/games", (req, res) => {
  res.render("games", { data: games });
});

app.get("/game_edit", (req, res) => {
  let id = Number(req.query.id);

  let game = games.find((item) => item.id === id);

  if (!game) {
    return res.status(404).send("ゲームが見つかりません");
  }

  res.render("game_edit", { game: game });
});

app.get("/game_detail", (req, res) => {
  // ① URLからIDを受け取って数値にする
  let id = Number(req.query.id);

  // ② IDが一致するゲームを探す
  let game = games.find((item) => item.id === id);

  // ③ 見つからなければ404を返す
  if (!game) {
    return res.status(404).send("ゲームが見つかりません");
  }

  // ④ 見つかったゲームをEJSに渡す
  res.render("game_detail", { game: game });
});
 
app.post("/game_add", (req, res) => {
  let newdata = {
    id: nextId++,
    name: req.body.name,
    genre: req.body.genre,
    progressType: req.body.progressType,
    progress: Number(req.body.progress)
  };

  games.push(newdata);
  res.redirect("/games");
});

app.post("/game_update", (req, res) => {
  let id = Number(req.body.id);

  let game = games.find((item) => item.id === id);

  if (!game) {
    return res.status(404).send("ゲームが見つかりません");
  }

  game.name = req.body.name;
  game.genre = req.body.genre;
  game.progressType = req.body.progressType;
  game.progress = Number(req.body.progress);

  res.redirect("/games");
});

app.post("/game_delete", (req, res) => {
  let id = Number(req.body.id);

  let index = games.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).send("ゲームが見つかりません");
  }

  games.splice(index, 1);

  res.redirect("/games");
});

// 書籍管理のサンプルデータ
let books = [
  {
    id: 1,
    title: "進撃の巨人",
    author: "諫山創",
    status: "読書中",
    page: 12
  }
];

let nextBookId = Math.max(0, ...books.map((book) => book.id)) + 1;

// 大学課題管理のサンプルデータ
let assignments = [
  {
    id: 1,
    title: "結合課題レポート3週目",
    subject: "アジャイルワーク",
    status: "提出済み",
    deadline: "2026-12-22"
  },
  {
    id: 2,
    title: "レポート",
    subject: "Webプログラミング",
    status: "未提出",
    deadline: "2026-12-26"
  }
];

let nextAssignmentId = Math.max(0, ...assignments.map((assignment) => assignment.id)) + 1;

// 書籍管理の処理
app.get("/books", (req, res) => {
  res.render("books", { data: books });
});

app.get("/book_edit", (req, res) => {
  let id = Number(req.query.id);

  let book = books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).send("書籍が見つかりません");
  }

  res.render("book_edit", { book: book });
});

app.get("/book_detail", (req, res) => {
  // ① URLからIDを受け取って数値にする
  let id = Number(req.query.id);

  // ② IDが一致する書籍を探す
  let book = books.find((item) => item.id === id);

  // ③ 見つからなければ404を返す
  if (!book) {
    return res.status(404).send("書籍が見つかりません");
  }

  // ④ 見つかった書籍をEJSに渡す
  res.render("book_detail", { book: book });
});
 
app.post("/book_add", (req, res) => {
  let newdata = {
    id: nextBookId++,
    title: req.body.title,
    author: req.body.author,
    status: req.body.status,
    page: Number(req.body.page)
  };

  books.push(newdata);
  res.redirect("/books");
});

app.post("/book_update", (req, res) => {
  let id = Number(req.body.id);

  let book = books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).send("書籍が見つかりません");
  }

  book.title = req.body.title;
  book.author = req.body.author;
  book.status = req.body.status;
  book.page = Number(req.body.page);

  res.redirect("/books");
});

app.post("/book_delete", (req, res) => {
  let id = Number(req.body.id);

  let index = books.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).send("書籍が見つかりません");
  }

  books.splice(index, 1);

  res.redirect("/books");
});

// 大学課題管理の処理
app.get("/assignments", (req, res) => {
  res.render("assignments", { data: assignments });
});

app.get("/assignment_edit", (req, res) => {
  let id = Number(req.query.id);

  let assignment = assignments.find((item) => item.id === id);

  if (!assignment) {
    return res.status(404).send("大学課題が見つかりません");
  }

  res.render("assignment_edit", { assignment: assignment });
});

app.get("/assignment_detail", (req, res) => {
  // ① URLからIDを受け取って数値にする
  let id = Number(req.query.id);

  // ② IDが一致する大学課題を探す
  let assignment = assignments.find((item) => item.id === id);

  // ③ 見つからなければ404を返す
  if (!assignment) {
    return res.status(404).send("大学課題が見つかりません");
  }

  // ④ 見つかった大学課題をEJSに渡す
  res.render("assignment_detail", { assignment: assignment });
});
 
app.post("/assignment_add", (req, res) => {
  let newdata = {
    id: nextAssignmentId++,
    title: req.body.title,
    subject: req.body.subject,
    status: req.body.status,
    deadline: req.body.deadline
  };

  assignments.push(newdata);
  res.redirect("/assignments");
});

app.post("/assignment_update", (req, res) => {
  let id = Number(req.body.id);

  let assignment = assignments.find((item) => item.id === id);

  if (!assignment) {
    return res.status(404).send("大学課題が見つかりません");
  }

  assignment.title = req.body.title;
  assignment.subject = req.body.subject;
  assignment.status = req.body.status;
  assignment.deadline = req.body.deadline;

  res.redirect("/assignments");
});

app.post("/assignment_delete", (req, res) => {
  let id = Number(req.body.id);

  let index = assignments.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).send("大学課題が見つかりません");
  }

  assignments.splice(index, 1);

  res.redirect("/assignments");
});

app.listen(8080, () => {
  console.log("記録管理システムを起動しました（ポート8080）。");
});