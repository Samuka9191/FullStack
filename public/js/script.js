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
    });
}

async function listarProdutos(){
    try {
        const resposta = await fetch(API_URL);
        if(!resposta.ok) throw new Error('Não foi possivel listar os produtos')
      
            const produtos = await resposta.json();
            listaProduto.innerHTML = '';

            if(produtos.length === 0){
                const linha = document.createElement('tr');
                const coluna = document.createElement('td')
                coluna.colSpan = 5;
                coluna.textContent = 'Nenhum produto cadastrado';
                linha.appendChild(coluna);
                listaProduto.appendChild(linha);
                return;
            }

            produtos.forEach((produto) => {
                const linha = document.createElement('tr')

                [produto.id, produto.nome, produto.descricao || '-', formatarPreco(produto.preco)]
                 .forEach((valor) => {
                    const coluna = document.createElement('td');
                    coluna.textContent = valor;
                    linha.appendChild(coluna);
                 })

                 const colunaAcoes = document.createElement('td');
                 const grupoBotoes = document.createElement('div');
                 grupoBotoes.className = 'acoes';

                 const botaoEditar = document.createElement('button')
                 botaoEditar.textContent = 'Editar';
                 botaoEditar.type = 'button';
                 botaoEditar.addEventListener =('click', () => prepararEdicao(produto))

                 const botaoExcluir = document.createElement('button');
                 botaoExcluir.textContent = 'Excluir';
                 botaoExcluir.type = 'button';
                 botaoExcluir.className = 'excluir'
                 botaoExcluir.addEventListener('click', () => excluirProduto(produto.id));

                 grupoBotoes.appendChild(botaoEditar, botaoExcluir);
                 colunaAcoes.appendChild(grupoBotoes);
                 linha.appendChild(colunaAcoes);

                 listaProduto.appendChild(linha);
            })

    } catch (erro) {
        mostrarMensagem(erro.mensagem, 'erro');
    }
}

