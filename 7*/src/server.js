import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import getUsers from "./utils.js";

export default async () => {
  const app = fastify();

  const users = getUsers();

  await app.register(view, { engine: { pug } });

  app.get("/", (req, res) => res.view("src/views/index"));

  // BEGIN (write your solution here)
  app.get("/users", (req, res) => {
    const term = req.query.term ?? "";
    const normalized = term.toLowerCase();
    const filtered = users.filter(({ username }) =>
      username.toLowerCase().includes(normalized)
    );

    return res.view("src/views/users/index", { users: filtered, term });
  });
  // END

  app.get("/users/:id", (req, res) => {
    const user = users.find(({ id }) => id === req.params.id);

    if (!user) {
      return res.status(404).send("User not found");
    }

    return res.view("src/views/users/show", { user });
  });

  return app;
};
