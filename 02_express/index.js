import express from 'express';
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 3000;



app.use(express.json());

let teaData = [];
let nextId = 1;

app.post('/teas',(req, res) => {
    const {name, price} = req.body;
    const newTea = {
        id: nextId++,
        name,
        price
    };
    teaData.push(newTea);
    res.status(201).send(newTea);
});

app.get('/teas', (req, res) => {
    res.status(200).send(teaData);
});

app.get('/teas/:id', (req, res) => {
    const id =parseInt(req.params.id);
    const tea = teaData.find(tea => tea.id === id);
    if (!tea) {
        return res.status(404).send('Tea not found');
    }
    res.status(200).send(tea);
});

app.delete('/teas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const teaIndex = teaData.findIndex(tea => tea.id === id);
    if (teaIndex === -1) {
        return res.status(404).send('Tea not found');
    }
    teaData.splice(teaIndex, 1);
    res.status(200).send(`{name: ${teaData[teaIndex].name} deleted}`);
});


app.put('/teas/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const tea=teaData.find(tea=>tea.id===id);
    if(!tea){
        return res.status(404).send("Tea not found");
    } 
    const {name, price} = req.body;
    tea.name = name;
    tea.price = price;
    res.status(200).send(tea);
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});