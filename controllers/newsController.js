const fastify = require('fastify')({ logger: true });
const path = require('path');
const fs = require("node:fs")
const { pipeline } = require("node:stream/promises")
const { ObjectId } = require('mongodb');

const listNews = async function (req, rep) {
    const news = await this.mongo.db.collection('newss').find({}).toArray();

    return rep.render("listNews.pug", { listNews: news, user: req.user })

}

const showCreateNews = async function (req, rep) {
    return rep.render("createNews.pug")

}


const createNews = async function (req, rep) {
    try {

        const data = req.body.img;

        console.log(data)
        console.log("req.body:", req.body)

        const title = req.body.title.value;
        const content = req.body.content.value;

        if (!title || !data.filename || !content) {
            return rep.code(400).send({ error: "Bạn cần nhập đủ thông tin" });
        }

        // Upload ảnh
        const buff = await data.toBuffer();
        const filename = Date.now() + "_" + data.filename;
        const filepath = "./upload/" + filename;

        await fs.promises.writeFile(filepath, buff);

        // Tạo URL ảnh
        const img = `/upload/${filename}`;

        // Lưu vào database
        await this.mongo.db.collection("newss").insertOne({
            title: title,
            img: img,
            content: content,
            createdAt: new Date(),
        });

        return rep.redirect("/list-news?success=1");

    } catch (error) {
        console.error("Error creating news:", error);
        return rep.redirect("/create-news?error=that bai ");
    }
}

const updateNews = async function (req, rep) {
    try {

        const data = req.body.img;

        const updateData = {
            title: req.body.title?.value,
            content: req.body.content?.value
        };
        console.log("updatedata:", updateData)

        if (data && data.filename) {
            const buff = await data.toBuffer();
            const filename = Date.now() + "_" + data.filename;
            const filepath = "./upload/" + filename;

            await fs.promises.writeFile(filepath, buff);
            updateData.img = `/upload/${filename}`;
        }

        await this.mongo.db.collection("newss").updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: updateData }
        );

        rep.redirect("/list-news");
    } catch (error) {
        rep.redirect(`/update-news/${req.params.id}?error=Update failed`);
    }
};

const showUpdateNews = async function (req, rep) {
    const updateNews = await this.mongo.db.collection("newss").findOne({ _id: new ObjectId(req.params.id) });
    return rep.render("updateNews.pug", { ShowUpDate: updateNews })
}

const deleteNews = async function (req, rep) {

    const result = await this.mongo.db.collection("newss").deleteOne({ _id: new ObjectId(req.params.id) });
    rep.redirect("/list-news")
}

const showNewsHomes = async function (req, rep) {
    const newsHome = await this.mongo.db.collection('newss').find({}).sort({ createdAt: -1 }).toArray();

    return rep.render("Home.pug", { NewsHome: newsHome })

}

const detailNews = async function (req, rep) {

    const detailNews = await this.mongo.db.collection("newss").findOne({ _id: new ObjectId(req.params.id) });
    return rep.render("detailNews.pug", { detailNews: detailNews })
}



module.exports = {
    createNews,
    showCreateNews,
    updateNews,
    deleteNews,
    showNewsHomes,
    detailNews,
    showUpdateNews,
    listNews

}