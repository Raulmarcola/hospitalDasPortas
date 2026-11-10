import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

import path from 'path';
import { fileURLToPath } from 'url';


// import authRoutes from './routes/authRoutes';
// import entregaRoutes from './routes/entregaRoutes';
// import itemPedidoRoutes from './routes/itemPedidoRoutes';
// import pedidoRoutes from './routes/pedidoRoutes';
// import produtoRoutes from './routes/produtoRoutes';
// import usuarioRoutes from './routes/usuarioRoutes';

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const corsOptions = {
    origin: 'http//localhost:3333',
    methods: 'POST, PUT, PATCH, DELETE, GET',
    credentials: true
};
// Cors é uma biblioteca de segurança que define as rotas e os métodos permitidos para a API
// Aqui, definimos as configurações nesse objeto corsOptions que será interpretado pela biblioteca cors

// app será a constante que recebe a biblioteca espress

const app = express();

// .use define quais funções da biblioteca estarão habilitadas no código

app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan('dev'));
// Morgan mapea o status code. Colocamos para ele fazer isso em função do 'dev', que contém o arquivo index
app.use(express.json());

app.use(express.static(path.join(__dirname, '..', 'publico')));

app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, '..', 'paginas', 'home.html'))
})

const apiPrefix = '/api';

// app.use(`${apiPrefix}/entregas`, entregaRoutes);

// app.use(`${apiPrefix}/login`, authRoutes);

// app.use(`${apiPrefix}/produtos`, produtoRoutes);

// app.use(`${apiPrefix}/pedidos`, pedidoRoutes);

// app.use(`${apiPrefix}/usuarios`, usuarioRoutes);

// app.use(`${apiPrefix}/itemPedido`, itemPedidoRoutes);

app.use((err, req, res, next) =>{
    console.error(err.stack);
    res.status(500).send('Algo deu errado no servidor!')
})

const PORTA = process.env.PORTA;
// A constante PORTA recebe o que está definido secretamente no .env
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`)
});