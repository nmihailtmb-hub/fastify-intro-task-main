import fastify from "fastify";
import getCompanies from "./utils.js";

export default () => {
  const app = fastify();

  const companies = getCompanies();

  // BEGIN (write your solution here)
  app.get("/companies/:id", async (req, reply) => {
    const { id } = req.params;
    const company = companies.find((item) => item.id === id);

    if (company === undefined) {
      return reply.code(404).send("Company not found");
    }

    return company;
  });
  // END

  return app;
};