const fastify = require('fastify')({ logger: true });
const { oth, othMultiple } = require("../oth-hook")
const auth = require("../auth-hook")
const {

    createNews,
    showCreateNews,
    showUpdateNews,
    updateNews,
    deleteNews,
    detailNews,
    listNews
} = require("../controllers/newsController",)

async function newRoutes(fastify, option) {
    fastify.get("/list-news", { onRequest: [auth, othMultiple(['admin', 'journalist'])] }, listNews)
    fastify.get("/create-news", { onRequest: [auth, othMultiple(['admin', 'journalist'])] }, showCreateNews)
    fastify.post("/create-news", { onRequest: [auth, othMultiple(['admin', 'journalist'])] }, createNews)

    fastify.get("/update-news/:id", { onRequest: [auth, othMultiple(['admin', 'journalist'])] }, showUpdateNews)
    fastify.post("/update-news/:id", { onRequest: [auth, othMultiple(['admin', 'journalist'])] }, updateNews)

    fastify.get("/delete-news/:id", { onRequest: [auth, othMultiple(['admin', 'journalist'])] }, deleteNews)

    // phần này cho người đọc (không cần auth và oth)
    fastify.get("/detail-news/:id", detailNews)

}

module.exports = newRoutes