import * as produtoService from '../services/produtoService.js';
import Joi from 'joi';

export const produtoCreateSchema = Joi.object({
    nomeProduto: Joi.string().max(50).required(),
    descricao: Joi.string().max(500).required(),
    tipo: Joi.string().max(30).required(),
    valor: Joi.string().required(),
    imagem: Joi.string().max(200).allow('')
});

export const produtoUpdateSchema = Joi.object({
    nomeProduto: Joi.string().max(50),
    descricao: Joi.string().max(500),
    tipo: Joi.string().max(30),
    valor: Joi.string(),
    imagem: Joi.string().max(200)
});

export const listarProdutos = async (req, res)=>{
    try{
        const {idProduto, nomeProduto, tipo, descricao} = req.query
        const produtos = await produtoService.findAll(idProduto, nomeProduto, tipo, descricao)

        res.json(produtos)
    }catch(error){
        console.error(`Erro ao buscar produtos: ${error}`)
        res.status(500).json({error: 'Erro ao buscar produtos'})
    }
};

export const adicionarProduto = async (req, res)=>{
    try{
        const dados = req.body;

        const novoProduto = await produtoService.create(dados) //Usando a função de serviço de criação do produto no sql a partir dos dados que capturamos do body

        res.status(201).json({message: 'Produto adicionado com sucesso.', data: novoProduto})
    }catch(error){
        console.error(`Erro ao adicionar produto: ${error}`)
        if (error.code === 'ER_DUP_ENTRY'){
            return res.status(409).json({error: 'IdProduto já cadastrado.'})
        }
        res.status(500).json({error: 'Erro ao adicionar produto.'});
    }
};

export const atualizarProduto = async (req, res)=>{
    try{
        const {idProduto} = req.params;
        const dados = req.body;

        const atualizado = await produtoService.update(dados, idProduto);

        if(!atualizado){
            return res.status(404).json({error: 'Produto Não encontrado.'})
        }
    }catch(error){
        console.error(`Erro ao atualizar Produto: ${error}`)
        res.status(500).json('Erro ao atualizar produto.')
    }
};

export const deletarProduto = async (req, res)=>{
    try{
        const {idProduto} = req.params;

        const exclusao = await produtoService.remove(idProduto)

        if(!exclusao){
            return res.status(404).json({error: 'Produto não encontrado!'})
        }
    }catch(error){
        console.error(`Erro ao deletar produto: ${error}`)
        res.status(500).json({error: 'Erro ao deletar Produto'})
    }
};