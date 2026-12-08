import express from 'express';
import * as produtoController from '../controllers/produtoController.js'

import { produtoCreateSchema, produtoUpdateSchema } from '../controllers/produtoController';

const route = express.Router()

route.post('/', validate(produtoCreateSchema), produtoController.adicionarProduto);

route.get('/', produtoController.listarProdutos);

route.patch('/:idProduto', validate(produtoUpdateSchema), produtoController.atualizarProduto);

route.delete('/:idProduto', produtoController.deletarProduto);

export default route;