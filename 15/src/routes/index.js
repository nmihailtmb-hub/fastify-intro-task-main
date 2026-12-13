import users from "./users.js";
import sessions from "./sessions.js";

const controllers = [users, sessions];

export default (app) => controllers.forEach((f) => f(app));