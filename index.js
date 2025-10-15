const express = require('express');

const app = express();

//function that returns a boolean if the age of the person is more than 14

function isOldEnoughMiddleware(req, res, next) {
    const age = req.query.age;
     if (age >= 14){
         next();
    } else {
        res.json({
            msg: "Sorry you are not of the age yet",
        })
    }
}

app.use(isOldEnoughMiddleware);

app.get("/ride2", isOldEnoughMiddleware, function(req, res){
       res.json({
        msg: "You have successfully riden the ride 2"
    })
})

app.get("/ride1", isOldEnoughMiddleware, function(req, res){
       res.json({
        msg: "You have successfully riden the ride 1"
    })
})

app.listen(3000);

// use this cmd to get rid of port in used error 
//kill -9 $(lsof -ti:3000) || true
//node index.js