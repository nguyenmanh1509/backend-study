const fastify = require('fastify')({ logger: true });
const auth = require("../auth-hook")
const { oth, othMultiple } = require("../oth-hook")


const {
    Home,
    showCreateUser,
    createUser, listUsers, deleteUser,
    showUpdateUser,
    updateUser
} = require("../controllers/userController")

const {
    showNewsHomes
} = require("../controllers/newsController")

async function userRoutes(fastify, option) {

    // showhome
    fastify.get("/", showNewsHomes);

    fastify.get("/create-user", { onRequest: [auth, oth('admin')] }, showCreateUser)
    fastify.post("/create-user", { onRequest: [auth, oth('admin')] }, createUser)
    fastify.get("/list-users", { onRequest: [auth, oth('admin')] }, listUsers)
    fastify.get("/delete-user/:id", { onRequest: [auth, oth('admin')] }, deleteUser)
    fastify.get("/update-user/:id", { onRequest: [auth, oth('admin')] }, showUpdateUser)
    fastify.post("/update-user/:id", { onRequest: [auth, oth('admin')] }, updateUser)
}

module.exports = userRoutes