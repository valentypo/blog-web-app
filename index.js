import express from "express";
import bodyParser from "body-parser"

const app = express();
const port = 3000;
let blogPosts = [];
let currentId = 0;

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/view", (req, res) => {
    res.render("viewPost.ejs", {blogs: blogPosts});
})

app.get("/add", (req, res) => {
    res.render("addPost.ejs");
})

app.post("/submit", (req, res) => {
    let newPost = {
        id: currentId++,
        title: req.body.title,
        content: req.body["blog-content"]
    };
    blogPosts.push(newPost);
    res.redirect("/view");
});

app.post("/delete/:id", (req, res) => {
    let postId = parseInt(req.params.id);
    blogPosts = blogPosts.filter(post => post.id !== postId);
    res.redirect("/view");
});

app.post("/edit/:id", (req, res) => {
    let postId = parseInt(req.params.id);
    let foundBlog = blogPosts.find(blog => blog.id === postId);
    res.render("editPost.ejs", {blog: foundBlog});
});

app.post("/edited/:id", (req, res) => {
    let postId = parseInt(req.params.id);
    blogPosts[postId].title = req.body.title;
    blogPosts[postId].content = req.body["blog-content"];
    res.redirect("/view");
});

app.listen(port, () => {
    console.log(`App running on ${port}!`);
});