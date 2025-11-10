//Variável que recebe mais de um conteúdo: array.

//Criar a variável com as cores dos botões.
var corBotoes = ["vermelho","azul", "verde", "amarelo"];

//Criar a variável que vai receber a sequência gerada pelo computador.
var sequenciaJogoComputador = [];

//Criar a variável que vai armazenar as cores do usuário.
var sequenciaJogoUsuario = [];

//Criar a variável para indicar o início do jogo.
var inicio = false;

//Criar a variável para indicar o nível do jogo.
var nivel = 0;

//Criar o evento de clique nos botões do jogo. Quando o usuário clica em um botão, uma função é disparada.
$(".botao").click(function () {
    //Capturar a cor do botão clicado.
    var corEscolhidaUsuario = $(this).attr("id");
    //Adicionar a cor escolhido a sequencia de cliques do usuário
    sequenciaJogoUsuario.push(corEscolhidaUsuario);
    //Reproduzir o som correspondente a cor escolhida.
    playSound(corEscolhidaUsuario);
    //Aplicar a animação visual ao botão clicando. 
    animatePress(corEscolhidaUsuario);
    //Verificar se a sequência de cores está correta.
    checkAnswer(sequenciaJogoComputador.length - 1);
});