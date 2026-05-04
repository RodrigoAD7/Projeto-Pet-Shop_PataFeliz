# Pata Feliz PetShop

## Identificação

Projeto: landing page funcional e responsiva para um pet shop fictício.

Autor: Rodrigo.

Curso: Introdução à Programação Front-End e Back-End.

## Descrição do projeto

O Pata Feliz PetShop é uma página web criada para funcionar como um cartão de visitas digital de uma marca de cuidados para pets. A proposta da página é apresentar a identidade visual do pet shop, destacar os principais serviços oferecidos, mostrar diferenciais por meio de indicadores e facilitar o contato com novos clientes através de um formulário de agendamento.

O projeto foi desenvolvido com HTML, CSS e JavaScript, seguindo os requisitos do desafio extra. A estrutura usa HTML semântico, com cabeçalho, navegação, conteúdo principal, seções específicas e rodapé. A estilização foi organizada no arquivo `style.css`, com variáveis de cores, layout responsivo, Flexbox, Grid, cards de serviços com `aspect-ratio`, botões de chamada para ação e uma área de destaque com elementos posicionados de forma sobreposta.

## Etapas de desenvolvimento

Primeiro foi definida a identidade visual do pet shop, usando uma paleta com verde, azul, amarelo e coral para transmitir cuidado, confiança e energia. A fonte externa Nunito foi escolhida por ter leitura fácil e um estilo acolhedor, adequado para uma marca voltada ao atendimento de tutores e animais de estimação.

Depois foi criada a seção de destaque, com navegação, título principal, texto de apoio, botões de ação e uma ilustração local de pet. Essa área utiliza `position: relative` e `position: absolute` para criar sobreposição entre o círculo de fundo, a imagem e o selo de indicador. Em seguida, foi desenvolvida a seção Sobre, estruturada com Grid e acompanhada de indicadores como quantidade de pets atendidos, anos de experiência e prazo de retorno.

Na seção de Serviços foram criados cards visuais para banho e hidratação, tosa higiênica, higiene preventiva e produtos selecionados. Cada card possui ícone, título, descrição, proporção visual controlada e efeito de interação ao passar o mouse. Por fim, foi criada a seção de Contato com dados do pet shop e um formulário funcional na camada de front-end.

O JavaScript foi usado para capturar o envio do formulário, impedir o recarregamento da página, validar campos obrigatórios, verificar formato de e-mail, conferir telefone com DDD e exibir uma mensagem de sucesso ou erro para o usuário. Essa interação demonstra manipulação básica do DOM e aplicação de lógica de programação.

## Como executar

1. Baixe ou mantenha todos os arquivos do projeto na mesma pasta.
2. Verifique se os arquivos `index.html`, `style.css`, `script.js` e a pasta `assets` estão juntos.
3. Abra o arquivo `index.html` em qualquer navegador moderno, como Chrome, Edge ou Firefox.
4. Navegue pelas seções da página e teste o formulário de agendamento.

Não é necessário instalar dependências, usar servidor local ou executar comandos no terminal. O projeto é estático e pode ser visualizado diretamente pelo navegador.
