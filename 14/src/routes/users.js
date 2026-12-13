import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
  app.post("/users", (req, res) => {
    const { firstName, lastName, email } = req.body;

    const user = {
      id: generateId(),
      firstName,
      lastName,
      email,
      token: generateToken(),
    };

    users.push(user);

    res.setCookie("token", user.token, { path: "/" });

    return res.redirect(app.reverse("user", { id: user.id }));
  });

  app.get("/users/:id", { name: "user" }, (req, res) => {
    const user = users.find((item) => item.id === req.params.id);

    if (!user || user.token !== req.cookies.token) {
      return res.status(404).send("User not found");
    }

    return res.view("src/views/users/show", { user });
  });
  // END
};
