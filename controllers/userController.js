const { randomBytes, createHmac } = require("node:crypto")
const { ObjectId } = require("mongodb");


//show Trang chu
const Home = async function (req, rep) {
    return rep.render("home.pug")
}

//show form CreateUser
const showCreateUser = async function (req, rep) {
    return rep.render("createUser.pug")
}

// logic xu ly thêm user
const createUser = async function (req, rep) {

    const { username, fullname, password, role } = req.body

    if (!username || !fullname || !password || !role) {
        return rep.code(400).send({ error: "Thiếu Thông tin vui lòng nhập đầy đủ" })
    } else {
        if (password.length < 6) {
            return rep.code(400).send({ error: "password phải ít nhất 6 kí tự" })

        } else {
            const checkUser = await this.mongo.db.collection("users").findOne({ username })
            if (checkUser) {
                return rep.code(400).send({ error: "username này đã tồn tại " })

            }
        }
    }

    const salt = randomBytes(16).toString('hex');
    const hmac = createHmac("sha256", salt);
    const hpass = hmac.update(req.body.password).digest("hex");
    await this.mongo.db.collection("users").insertOne({
        username,
        fullname,
        salt,
        hpass,
        role
    })
    rep.redirect("/list-users");
}

const deleteUser = async function (req, rep) {
    const result = await this.mongo.db.collection("users").deleteOne({ _id: new ObjectId(req.params.id) });
    rep.redirect("/list-users")
}

// hien thi list user
const listUsers = async function (req, rep) {
    const ListUsers = await this.mongo.db.collection('users').find({}).toArray();
    return rep.render("listUsers.pug", { ListUsers: ListUsers, user: req.user });
    // dung trong pug.     // ten bien tao o tren
}

// hien thi from update-user
const showUpdateUser = async function (req, rep) {
    const user = await this.mongo.db.collection("users").findOne({ _id: new ObjectId(req.params.id) });
    return rep.render("updateUser.pug", { showUser: user })
}
const updateUser = async function (req, rep) {
    await this.mongo.db.collection("users").updateOne(
        { _id: new ObjectId(req.params.id) },
        {
            $set: {
                username: req.body.username,
                fullname: req.body.fullname,
                role: req.body.role
            }
        }
    );
    rep.redirect("/list-users");
}
module.exports = { Home, showCreateUser, createUser, listUsers, deleteUser, showUpdateUser, updateUser }