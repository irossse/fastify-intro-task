import generateUsers, { decrypt } from "../utils.js";

export default (app) => {
  const users = generateUsers();

  // BEGIN (write your solution here)
  app.get("/sessions/new", (req, res) => {
  res.view("src/views/sessions/new");
});

app.post("/sessions", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (user) => user.username === username
      && decrypt(user.password) === password,
  );

  if (!user) {
    return res.view("src/views/sessions/new", {
      error: "Wrong username or password",
    });
  }

  req.session.username = user.username;

  res.redirect("/");
});

app.post("/sessions/delete", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});
  // END
};
