const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const SECRET_KEY = "clave_secreta";

// usuario de prueba
const usuario = {
    username: "admin",
    password: "123456"
};


// LOGIN
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (username === usuario.username && password === usuario.password) {

        const token = jwt.sign(
            { username: username },
            SECRET_KEY,
            { expiresIn: "1h" }
        );

        return res.json({
            message: "Login correcto",
            token: token
        });
    }

    res.status(401).json({
        message: "Credenciales incorrectas"
    });
});


// middleware validar token
function verificarToken(req, res, next){

    const bearerHeader = req.headers["authorization"];

    if(!bearerHeader){
        return res.status(403).json({message:"Token requerido"});
    }

    const token = bearerHeader.split(" ")[1];

    jwt.verify(token, SECRET_KEY, (err, data)=>{

        if(err){
            return res.status(401).json({message:"Token inválido"});
        }

        req.user = data;
        next();
    });

}


// endpoint protegido
app.get("/perfil", verificarToken, (req,res)=>{

    res.json({
        message:"Acceso permitido",
        usuario:req.user
    });

});


app.listen(3000, ()=>{
    console.log("Servidor corriendo en puerto 3000");
});