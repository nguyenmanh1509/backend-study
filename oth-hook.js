function oth(role) {
    return (req, rep, done) => {
        //req.user && req.user.role để kiểm tra xem user hay role có null hay không
        // có thể xóa cũng được vì đoạn sau so sánh với role thì kết quả vẫn như vậy
        if (req.user && req.user.role && req.user.role === role) {
            done()
        } else {
            rep.send("ban k co quyen truy cap")
        }
    }
}

function othMultiple(roles) {
    return (req, rep, done) => {
        if (req.user && req.user.role && roles.includes(req.user.role)) {
            done()
        } else {
            rep.send("ban k co quyen truy cap")
        }
    }
}

module.exports = { oth, othMultiple }