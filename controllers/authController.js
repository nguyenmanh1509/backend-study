const fastify = require('fastify')({ logger: true });

const { randomBytes, createHmac } = require("node:crypto")
const { ObjectId } = require("mongodb");
const jwt = require("jsonwebtoken");


const SECRETKEY = require("../config").SECRETKEY;


const showLogin = async function (req, rep) {
    return rep.render("login.pug")
}

const login = async function (req, rep) {
    const user = await this.mongo.db.collection("users").findOne({ username: req.body.username });

    console.log(user)
    if (!user) {
        return rep.send("Sai tài khoản");
    }

    const newHpass = createHmac("sha256", user.salt).update(req.body.password).digest("hex");

    if (newHpass !== user.hpass) {
        return rep.send("Sai mật khẩu");
    }

    const token = jwt.sign({ username: user.username, role: user.role }, SECRETKEY);
    // lưu vào cookie
    rep.cookie("token", token);

    switch (user.role) {
        case 'admin':
            return rep.redirect('/list-users');
        case 'journalist':
            return rep.redirect('/list-news');

    }
};

const register = async function (req, rep) {

}

const logout = async function (req, rep) {
    rep.clearCookie('token');
    rep.redirect('/login');
}


module.exports = { login, showLogin, register, logout }