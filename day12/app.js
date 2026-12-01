const express = require('express')
const app = express()
app.set('view engine', 'ejs')
const path = require('path')


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')));
const port = 3000;
app.listen(port, () => {
    console.log(`server is running on port ${port}`)
});
//  app.use("views", path.join(__dirname, 'views') );


app.get("/", function (req, res) {
    res.render("01")
});

app.get("/profile/:username", (req, res) => {
    const { username } = req.params;

    res.render("instagram", { username });
}
);

app.get("/list", (req, res) => {
    arr = ["ram", "shayam", "amit", "sujeet"]
    //  const {username}= req.params ;
    app.render("list",
        { arr }, (err, html) => {
            if (err) {
                console.log(err);
            } else {
                res.send(html);
            }
        }

    )
});


// app.get('instagram/:username', (req, res) => {
//     let {username }= req.params;
//     console.log(username);
//     const instaData=('./data.json');
//     console.log(instaData);
//     const userData= instaData[username];
//     console.log(userData);
//     res.render("instagram.ejs", { username, userData });
// }
// );