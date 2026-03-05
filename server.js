const express = require('express')
const app = express()
const clientes = require('./clientes.json')

const PORT = 3000

// Endpoint 1
// Regresa todos los créditos activos
app.get('/creditos', (req, res) => {

const creditosActivos = clientes.filter(cliente => cliente.activo === true)

res.json(creditosActivos)

})


// Endpoint 2
// Créditos activos mayores a un importe
app.get('/creditos/:importe', (req, res) => {

const importe = parseInt(req.params.importe)

const creditos = clientes.filter(cliente =>
cliente.activo === true && cliente.credito > importe
)

res.json(creditos)

})


// Endpoint 3
// Créditos por cliente
app.get('/creditos-cliente/:id', (req, res) => {

const id = req.params.id

const cliente = clientes.find(cliente => cliente.id === id)

if(!cliente){
return res.status(404).json({mensaje:"Cliente no encontrado"})
}

res.json({
id: cliente.id,
nombre: cliente.nombre,
credito: cliente.credito,
activo: cliente.activo
})

})


app.listen(PORT, () => {
console.log(`Servidor corriendo en puerto ${PORT}`)
})