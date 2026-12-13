import generateUsers, { decrypt } from "../utils.js";

export default (app) => {
  const users = generateUsers();

  // BEGIN (write your solution here)
  app.get("/sessions/new", (req, res) => {
    return res.view("src/views/sessions/new", { error: null, values: {} });
  });

  app.post("/sessions", (req, res) => {
    const { username, password } = req.body;
    const user = users.find((u) => u.username === username);

    if (!user || decrypt(user.password) !== password) {
      return res.view("src/views/sessions/new", {
        error: "Wrong username or password",
        values: { username },
      });
    }

    req.session.username = user.username;
    return res.redirect("/");
  });

  app.post("/sessions/delete", (req, res) => {
    req.session.destroy();
    return res.redirect("/");
  });
  // END
};
