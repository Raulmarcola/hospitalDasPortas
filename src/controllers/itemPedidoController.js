import * as itemPedidoService from '../services/itemPedidoService.js';
import Joi from 'joi';

export const itemPedidoCreateSchema = Joi.object({
    qtdProduto: Joi.string().required(),
    valorParcial: Joi.string().required(),
    idPedido: Joi.string().required(),
    idProduto: Joi.string().required()
});

export const itemPedidoUpdateSchema = Joi.object({
    qtdProduto: Joi.string(),
    valorParcial: Joi.string(),
    idPedido: Joi.string(),
    idProduto: Joi.string()
});

export const listarItemPedido = async (req, res)=>{

}

export const adicionarItemPedido = async (req, res)=>{
    
}

export const atualizarItemPedido = async (req, res)=>{
    
}

export const deletarItemPedido = async (req, res)=>{
    
}