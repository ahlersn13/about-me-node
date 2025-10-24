//Require express
const express = require ("express");

//app object
const app = express();

//home page
app.get("/", function(req,res) {
	res.send (`
        <h1> Welcome to my first Node.js web site.</h1>
        <p>Links to other pages: </p>
            <ul>
                <li><a href="/contact">Contact Us</a></li>
                <li><a href="/bio">About Me</a></li>
            </ul>
        `);
});

//contact page
app.get("/contact", function(req,res) {
	res.send (`
        <h1>Nick Ahlers Contact Information</h1>
        <p>Contact me by phone at 419-953-2085</p>
        <p>Contact me by email at ahlers03@email.franklin.edu</p>
                <p>Links to other pages: </p>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/bio">About Me</a></li>
            </ul>
            `);
});

//bio page
app.get("/bio", function(req,res) {
	res.send (`
        <h1>About Me</h1> 
        <p>My name is Nick Ahlers. I live in Dayton, OH. I manage the website</p>
        <p>I am studying for my Masters in Information Technology at Franklin University</p>
                <p>Links to other pages: </p>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/contact">Contact Us</a></li>
            </ul>
            `);
});

let port = process.env.PORT;

// If running locally, use the static port 8002
if (!port) {
  port = 8002;
}
app.listen(port);