const fastify = require('fastify')({ logger: true });
const path = require('path');
const fs = require("fs");
fastify.register(require("@fastify/cookie"), { hook: "onRequest" });
fastify.register(require('@fastify/multipart'), {
    attachFieldsToBody: true, // có dòng này thì dùng được req.body
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB
    }
});

// --- ĐĂNG KÝ CÁC PLUGIN  ---

// Plugin cho view engine (Pug)
fastify.register(require("@fastify/view"), {
    engine: {
        pug: require("pug")
    },
    root: "./view",
    propertyName: 'render'
});

// Plugin để phục vụ các file tĩnh (CSS, JS, images)
fastify.register(require("@fastify/static"), {
    root: path.join(__dirname, "public"),
    prefix: "/static/"
});
fastify.register(require("@fastify/static"), {
    root: path.join(__dirname, "upload"),
    prefix: "/upload",
    decorateReply: false
});
// Plugin để xử lý form data
fastify.register(require('@fastify/formbody'));


// Plugin kết nối MongoDB
fastify.register(require('@fastify/mongodb'), {
    forceClose: true,
    url: 'mongodb://127.0.0.1:27017/news'
});

// ĐĂNG KÝ PLUGIN ROUTES

fastify.register(require('./routes/userRoutes'));
fastify.register(require('./routes/authRoutes'))
fastify.register(require('./routes/newRoutes'))



fastify.listen({ port: 3000 }, (err) => {
    if (err) {
        fastify.log.error(err)
        process.exit(1)
    }
    console.log('Server running on http://localhost:3000');
})

