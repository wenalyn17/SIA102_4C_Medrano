const express = require ('express');
const app = express();
const PORT = 3000;

app.get(`/`,(req,res)=>{
    res.send(`
        <!DOCTYPE html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        h1{color: red;font-size: medium;}
    </style>
</head>
<body>
    <h1>Server Under Maintenance</h1>
    <p>We are currently performing schedule maintenance. PLease check back later.</p>
    <p>Thank you for your patience!</p>
</body>
</html>
    `);
});

app.listen(PORT,()=> {
    console.log(`server is running on http://localhost:${PORT}`);

});