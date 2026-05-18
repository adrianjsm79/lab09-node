require('dotenv').config()
const http = require('http')

function requestController(){
    console.log('Bienvenido papu :D')
}

const server = http.createServer(requestController)
const PORT = process.env.PORT

server.listen(PORT, function(){
    console.log('app corriendo en : ' + PORT)
})
