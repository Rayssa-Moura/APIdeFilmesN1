const express = require("express");

const app = express(); 


app.use(express.json());

app.get("/", (req, res)=>{
    res.send("API de filmes");
} )

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})


const filmes = [ 

{
     id: 1,
    titulo: "Interestelar",
    genero: "Ficção"
},
{
     id: 2,
    titulo: "veloses e furiosos 5",
    genero: "ação"
},
{
     id: 3,
    titulo: "as branquelas",
    genero: "comedia"
},
{
     id: 4,
    titulo: "o poderoso chefão",
    genero: "Drama"
},
{
     id: 5,
    titulo: "missão impossível",
    genero: "ação"
},
{
     id: 6,
    titulo: "até que a sorte nos separe",
    genero: "comedia"
},
{
     id: 7,
    titulo: "oblivion",
    genero: "Ficção"
},
];

app.get("/filmes", ( req, res) => {
    res.json(filmes);
});



app.get("/filmes/:id", (req, res)=>{
    const idQueFoiPegoNaURL = Number(req.params.id);
    const filmeEncontrado = filmes.find(
        (filmes)=> filmes.id ===idQueFoiPegoNaURL,
    );

 res.json(filmeEncontrado);


});

app.post("/filmes",(req,res)=>{
const novoFilme ={
    id: filmes.length + 1,
    titulo: req.body.titulo,
    genero: req.body.genero,
};

filmes.push(novoFilme);

res.send(`Filme ${novoFilme.titulo} foi cadastrado com sucesso`);
});

const PORT = 3000; 

app.listen(PORT, () => {
console.log(`Servidor rodando na porta http://localhost:${PORT}`);

});