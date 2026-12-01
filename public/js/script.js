const API_URL = '/api/produtos';

const formProduto = document.getElementById('formProduto');
const produtoId = document.getElementById('produtoId');
const nome = document.getElementById('nome');
const descricao = document.getElementById('descricao');
const preco = document.getElementById('preco');
const listaProduto = document.getElementById('listaProduto');
const mensagem = document.getElementById('mensagem');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const btnAtualizar = document.getElementById('btnAtualizar');

function mostrarMensagem(texto, tipo = 'sucesso'){
    mensagem.textContent = texto;
    mensagem.className = tipo;

}

function limparFormulario(){
    formProduto.reset();
    produtoId.value = '';
    tituloFormulario.textContent = 'Novo Produto';
    btnSalvar.textContent = 'Cadastrar Produto';
    btnCancelar.hidden = true;

}

function formatarPreco(valor){
    return Number(valor).toLocaleString('pt-BR', { 
        style: 'currency',
        currency: 'BRL'
    })
}