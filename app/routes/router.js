
const express = require("express");
// Importa o Express, utilizado para criar o servidor e gerenciar as rotas

const router = express.Router();
// Cria um sistema de rotas separado para organizar os endereços do site

const { body, validationResult } = require("express-validator");
// Importa ferramentas do Express Validator para verificar os dados dos formulários


router.get("/cadastro", function (req, res) {
  // Cria uma rota GET para acessar a página de cadastro

  res.render("pages/cadastro", {
    "erros": null,
    // Envia a variável erros vazia, pois ainda não existem erros de validação

    "valores": {"nome":"","email":"","cpf":""},
    // Envia os campos vazios para preencher o formulário inicialmente

    "retorno": null
    // Informa que ainda não existem dados retornados pelo formulário
  });
});


// Cria uma rota POST para receber os dados enviados pelo formulário de cadastro

router.post(
  "/cadastro",

  body("nome").isLength({ min: 3, max: 30 })
      .withMessage("Nome deve ter de 3 a 30 caracteres!"),
  // Verifica se o nome possui entre 3 e 30 caracteres
  // Caso não esteja correto, apresenta a mensagem de erro

  body("email").isEmail(),
  // Verifica se o e-mail possui um formato válido

  body("cpf").isLength({ min: 11, max: 14 }),
  // Verifica se o CPF possui entre 11 e 14 caracteres

  function (req, res) {
    // Função executada depois das verificações dos campos

    const errors = validationResult(req);
    // Guarda o resultado das validações realizadas no formulário

    if (!errors.isEmpty()) {
      // Verifica se existe algum erro de validação

      console.log(errors);
      // Mostra os erros no terminal para ajudar na identificação de problemas

      return res.render("pages/cadastro", {
        "erros": errors,
        "valores":req.body,
        "retorno":null
      });
      // Retorna para a página de cadastro, enviando os erros
      // e mantendo os dados que o usuário já digitou
    }

      return res.render("pages/cadastro", {
        "erros": null,
        "valores":req.body,
        "retorno":req.body
      });
      // Se não houver erros, retorna para a página de cadastro
      // enviando os dados preenchidos pelo usuário
  }
);


// Cria uma rota GET para acessar a página inicial

router.get("/", (req, res)=>{
    res.render('pages/index');
    // Renderiza o arquivo index.ejs dentro da pasta pages
})


// Cria uma rota GET para acessar a página de elétrica

router.get("/eletrica", (req, res)=>{
    res.render('pages/eletrica');
    // Renderiza a página de elétrica
})


// Cria uma rota GET para acessar a página de hidráulica

router.get("/hidraulica", (req, res)=>{
    res.render('pages/hidraulica');
    // Renderiza a página de hidráulica
})


// Cria uma rota GET para acessar a página de login

router.get("/login", (req, res)=>{
    res.render('pages/login');
    // Renderiza a página de login
})


// Cria uma rota GET para acessar a página de cadastro

router.get("/cadastro", (req, res)=>{
    res.render('pages/cadastro');
    // Renderiza a página de cadastro
})


// Cria uma rota GET para acessar a página de pintura

router.get("/pintura", (req, res)=>{
    res.render('pages/pintura');
    // Renderiza a página de pintura
})


// Cria uma rota GET para acessar a página de projetos

router.get("/projetos", (req, res)=>{
    res.render('pages/projetos');
    // Renderiza a página de projetos
})


// Cria uma rota GET para acessar a página de serviços

router.get("/servicos", (req, res)=>{
    res.render('pages/servicos');
    // Renderiza a página de serviços
})


// Cria uma rota GET para acessar a página sobre nós

router.get("/sobre", (req, res)=>{
    res.render('pages/sobre');
    // Renderiza a página sobre nós
})


// Cria uma rota POST para receber os dados do formulário de login

router.post("/login", (req, res)=>{
    // Recupera os dados enviados pelo formulário
    // req representa a requisição recebida pelo servidor
    // body guarda os dados enviados pelo formulário
    // name identifica cada campo do formulário

    let nomeUser = req.body.nome;
    // Guarda o nome de usuário ou e-mail digitado

    let senhaUser = req.body.senha;
    // Guarda a senha digitada

    if(nomeUser == "mma@gmail.com" && senhaUser == "1234"){
        // Verifica se o usuário e a senha correspondem aos valores definidos

        res.render("pages/login");
        // Renderiza novamente a página de login

        res.send("Login realizado com sucesso!");
        // Tenta enviar uma mensagem de sucesso ao usuário
    }else{
        // Executa este trecho se os dados estiverem incorretos

        res.send("Nome de usuário e/ou senha inválidos!");
        // Envia uma mensagem informando que os dados estão incorretos
    }

})


// Rota POST /cadastro: recebe os dados enviados pelo formulário
// e exibe as informações em uma resposta

router.post("/cadastro", (req, res)=>{

    // Recupera os dados do formulário usando req.body
    // O nome depois de req.body deve ser igual ao atributo name do campo

    let nome = req.body.nome;
    // Guarda o nome digitado pelo usuário

    let email = req.body.email;
    // Guarda o e-mail digitado pelo usuário

    let senha = req.body.senha;
    // Guarda a senha digitada pelo usuário

    let cSenha = req.body.cSenha;
    // Guarda a confirmação de senha digitada pelo usuário


    // Envia uma resposta para o cliente

    res.send(`Nome: ${nome}, e-mail: ${email} senha: ${senha} confirmação de senha ${cSenha}`);
    // Mostra os dados recebidos em uma mensagem no navegador

})


// Cria outra rota GET para acessar a página de cadastro

router.get("/cadastro", (req, res)=>{
    res.render("pages/cadastro");
    // Renderiza a página de cadastro
})


// Cria uma rota GET para acessar a página de perfil

router.get("/perfil", (req, res)=>{
    res.render("pages/perfil");
    // Renderiza a página de perfil
})


// Exporta as rotas para que possam ser utilizadas no arquivo principal do servidor

module.exports = router;