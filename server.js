const express=require('express');const app=express();app.use(express.static('public'));app.get('*',(r,s)=>s.sendFile(__dirname+'/public/index.html'));app.listen(process.env.PORT||3000);
