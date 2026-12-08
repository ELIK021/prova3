const express = require('express');
const app = express();
app.use(express.json());

let produtos = [
  { id: 1, nome: 'Microfone', preco: 100 },
  { id: 2, nome: 'Headset', preco: 150 },
   { id: 3, nome: 'Caixa de Som', preco: 200 },
];
let proximoId = 4;

produtos.sort((a, b) => a.preco - b.preco);
    

app.get('/produtos', (req, res) => {
  res.status(200).json(produtos);
});

app.get('/produtos/:id', (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; i < produtos.length; i++) {
      if (produtos[i].id === id) {
        posicao = i;
        break;
      }
    }
    if (posicao !== -1) {
      res.status(200).json(produtos[posicao]);
    } else {
      res.status(404).json({ error: 'Produto não encontrado' });
    }
});

app.post("/produtos", (req, res) => {
    let novoProduto = {
        id: proximoId,
        nome: req.body.nome,
        preco: req.body.preco
    }
    proximoId++;
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);   

});

app.delete("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id){
            posicao = i;
            break;
        }
    }
    if (posicao !== -1) {
        produtos.splice(posicao, 1);
        res.status(200).json({ message: 'Produto removido com sucesso' });
    } else {
        res.status(404).json({ error: 'Produto não encontrado' });
    }
});




app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});