const express = require('express'); // to require express
const methodOverride = require('method-override'); // to use path and delete request by form whic cannot be done directly
let data = require('./data/data');
const path = require('path');  // to require path
const { v4:uuidv4 } = require('uuid');

const app = express();


app.set('view engine', 'ejs'); // setting view engine to ejs 
app.set('views', path.join(__dirname, 'views')); // setting path of view 

app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public'))); // middleware to serve public file 
app.use(express.urlencoded({expended:true})); //middle ware
app.use(express.json()); // middle ware

const port = 8080; 
app.listen(port, () => {
    console.log(`i am listening on port ${port}`);
});

/*-----------------------------get requests--------------------------------- */

app.get('/posts', (req, res) => {
    res.render('index.ejs', {data});
    // console.log(data);
});

app.get('/posts/new', (req, res) => {
    res.render('form.ejs');
});


app.get('/posts/:id', (req, res) => {
    const {id} = req.params;
    const post = data.find((post) => post.id === (id));
    if (post) {
        res.render('post.ejs', {post});
    } else {
        res.send ('post does not exist!')
    }
});

app.get('/posts/:id/edit', (req, res) => {
    const {id} = req.params;
    const post = data.find((post) => post.id === (id));
    res.render('edit.ejs', {post});
});

/*-----------------------------post requests--------------------------------- */

app.post('/posts', (req, res) => {
    const post = req.body;
    post.id = uuidv4();
    console.log(post);
    data.push(post);
    res.redirect('/posts');
});

/*-----------------------------patch requests--------------------------------- */

app.patch('/posts/:id', (req, res) => {
    const {id} = req.params;
    const post = data.find((post) => post.id === (id));
    const {content} = req.body;
    post.content = content;
    // res.send(content);
    // console.log(post);
    res.redirect('/posts');
});

/*-----------------------------delete requests--------------------------------- */
app.delete('/posts/:id', (req, res) => {
    const {id} = req.params;
    // const post = data.find((post) => post.id === (id));
    data = data.filter((post) => post.id !== id)
    res.redirect('/posts');


})
