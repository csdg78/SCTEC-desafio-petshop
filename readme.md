# Landing Page PetCare - Desafio Extra SCTEC

## 1. Identificação do Projeto e do Autor
**Projeto:** Landing Page Funcional para Pet Shop (PetCare)
**Curso:** Introdução à Programação Front-End e Back-End (IP 20h A)
**Autor:** Carolina Subotovsky
**Instituição:** SCTEC / LAB365 SENAI/SC
**Data:** 25 Abril de 2026

---

## 2. Descrição das Etapas de Desenvolvimento

Este projeto foi desenvolvido como parte do desafio extra do Ciclo 2 da Carreira Tech. A proposta consistiu na criação de uma landing page para um pet shop, aplicando conhecimentos técnicos de Front-End para criar uma solução moderna, responsiva e com propósito comercial.

### 2.1. Planejamento e Identidade Visual
A primeira etapa envolveu a definição da marca "PetCare". Escolhi uma paleta de cores baseada em tons quentes (laranja) para transmitir acolhimento e energia e o azul para transmitir confiança e cuidado. Utilizei as fontes 'Luckiest Guy' e 'Google Sans' via Google Fonts para garantir uma leitura clara e profissional em diferentes dispositivos e titulos e destaques mais atraente.

### 2.2. Estruturação Semântica (HTML)
Utilizei HTML5 semântico para garantir que a página seja acessível e bem interpretada por motores de busca. A estrutura foi dividida em:
- **Header:** Contendo a navegação.
- **Main:** Com as seções "Destaque" (Hero), "Sobre" e "Serviços".
- **Section (Contato):** Onde reside o formulário interativo e outras informações de contato e medias sociais (links inventados para fins demonstrativos).
- **Footer:** Informações de copyright e rodapé.

### 2.3. Estilização e Layout (CSS)
O layout foi construído focando na organização visual e na experiência do usuário:
- **Seção de Destaque:** Apliquei técnicas de `position: relative` e `absolute` para posicionar imagens de destaque de forma sobreposta, criando profundidade visual. Incluí botões de Chamada para Ação (CTA) destacados para incentivar o agendamento de serviços. Utilizei diferentes imagens e posições dependendo se for desktop ou mobile.
- **Seção Sobre:** Usei **Flexbox** para alinhar o texto institucional e um sistema de **CSS Grid** para os indicadores de desempenho (stats), como o número de pets atendidos.
- **Seção de Serviços:** Usei **Flexbox** para exibir os serviços em cards, e que seja responsivo alinhandose corretamente em todas as telas.
- **Responsividade:** O projeto é totalmente responsivo, utilizando Media Queries para reorganizar o conteúdo em telas menores, garantindo que o formulário e os cards de serviço permaneçam legíveis e organizados.

### 2.4. Interatividade e Lógica (JavaScript)
Para atender ao requisito de interatividade básica e validação:
- Implementei um script que intercepta o envio do formulário de contato.
- O código realiza uma validação básica de campos obrigatórios e verifica o formato do e-mail.
- Caso os dados estejam incorretos, o DOM é manipulado para exibir uma mensagem de erro amigável ao usuário indicando qual foi o erro.
- Caso os dados estejam corretos, mostrara um alerta indicando que a mensagem foi enviada, limpando o formulário em seguida.

---

## 3. Guia Rápido de Execução

Para visualizar o projeto localmente, siga estas instruções simples:

1. **Extração:** Certifique-se de que todos os arquivos extraídos do .zip estão na mesma pasta (index.html, style.css, script.js e a pasta de assets).
2. **Navegador:** Localize o arquivo `index.html` na pasta raiz do projeto.
3. **Execução:** Dê um clique duplo no arquivo `index.html` ou clique com o botão direito e selecione "Abrir com" seguido pelo seu navegador de preferência (Google Chrome, Firefox, Microsoft Edge ou Safari).
4. **Interação:** Role a página para ver as animações e o layout. Vá até a seção de contato e preencha o formulário para testar a validação em JavaScript.

---

## 4. Tecnologias Utilizadas
- **HTML5:** Estruturação semântica.
- **CSS3:** Estilização, Flexbox, Grid e Responsividade.
- **JavaScript:** Validação de formulários e manipulação do DOM.
- **Google Fonts:** Tipografia personalizada.

---