const jwt = require("jsonwebtoken");

const SECRETKEY = require("./config").SECRETKEY;

function auth(req, rep, done) {
    if (req.cookies && req.cookies.token) {
        try {
            const user = jwt.verify(req.cookies.token, SECRETKEY);
            req.user = user;
            done();
        } catch (error) {
            rep.redirect("/login");
        }
    } else {
        rep.redirect("/login");
    }
}

module.exports = auth;
