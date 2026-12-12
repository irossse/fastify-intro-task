import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
  app.post("/users", (req, res) => {

    const id = generateId()
    const token = generateToken()
    const user = { ...req.body, id, token }
    users.push(user)


    res.setCookie("token", token)
    return res.redirect(`/users/${id}`)
})

  app.get("/users/:id", (req, res) => {
    const user = users.find(({ id }) => id === req.params.id)
    const token = req.cookies.token

    if (!user || user.token !== token) {
      return res.code(404).send("User not found")
    }

    return res.view("src/views/users/show", { user })
})
  // END
};
