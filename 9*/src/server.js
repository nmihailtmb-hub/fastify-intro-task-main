import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import formbody from "@fastify/formbody";
import yup from "yup";
import { generateId } from "./utils.js";

export default async () => {
  const app = fastify();

  const articles = [];

  await app.register(view, { engine: { pug } });
  await app.register(formbody);

  app.get("/", (req, res) => res.view("src/views/index"));

  app.get("/articles", (req, res) => {
    res.view("src/views/articles/index", { articles });
  });

  // BEGIN (write your solution here)
  const articleSchema = yup.object({
    title: yup
      .string()
      .trim()
      .min(2, "Название не должно быть короче двух символов")
      .required("Название не должно быть короче двух символов"),
    text: yup
      .string()
      .trim()
      .min(10, "Статья должна быть не короче 10 символов")
      .required("Статья должна быть не короче 10 символов"),
  });

  app.get("/articles/new", (req, res) => {
    return res.view("src/views/articles/new", { errors: {}, values: {} });
  });

  app.post("/articles", async (req, res) => {
    const { title = "", text = "" } = req.body;
    const values = { title, text };
    const errors = {};

    try {
      await articleSchema.validate(values, { abortEarly: false });
    } catch (err) {
      for (const e of err.inner) {
        errors[e.path] = e.message;
      }
    }

    if (articles.some((a) => a.title === title.trim())) {
      errors.title = "Статья с таким названием уже существует";
    }

    if (Object.keys(errors).length > 0) {
      return res.view("src/views/articles/new", { errors, values });
    }

    const article = { id: generateId(), title: title.trim(), text: text.trim() };
    articles.push(article);
    return res.redirect("/articles");
  });
  // END

  app.get("/articles/:id", (req, res) => {
    const article = articles.find(({ id }) => id === req.params.id);

    if (!article) {
      return res.status(404).send("article not found");
    }

    return res.view("src/views/articles/show", { article });
  });

  return app;
};
