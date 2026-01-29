const { login, logout, showLogin, register } = require("../controllers/authController")

async function authRoutes(fastify, option) {

    fastify.get("/login", showLogin) // hien thi trang login
    fastify.post("/login", login) // thuc hien login
    fastify.get("/register", register) // hien thi trang dang ki
    fastify.post("/register", register) // thuc hien dang ki
    fastify.get("/logout", logout)
}

module.exports = authRoutes
