# CareFlow UX - Prontuário Eletrônico do Paciente (Beira de Leito)

Sistema web moderno focado em eficiência cognitiva, redução de cliques e segurança do paciente na administração de medicamentos à beira do leito.

🔗 **Link do Sistema Online (Deploy):** https://care-flow-ux.vercel.app

---

## 🛠️ DOCUMENTAÇÃO TÉCNICA

### 1. Arquitetura do Sistema e Tecnologias
O projeto foi desenvolvido utilizando uma arquitetura modular e desacoplada (Front-end e API Mockada), permitindo fácil migração de infraestrutura:
* **Front-end:** HTML5, CSS3 (com foco em design responsivo para tablets) e JavaScript Assíncrono.
* **Camada de Dados (Evolução):** Modelado inicialmente em SQL Relacional e convertido para NoSQL (**MongoDB**) utilizando documentos JSON-like para eliminar a latência de buscas complexas.
* **Testes Automatizados:** Cobertura de fluxos críticos de ponta a ponta (E2E) com **Cypress**.

### 2. Estrutura de Pastas
```text
careflow-ux/
├── css/
│   └── style.css          # Estilização e Design System de acessibilidade
├── js/
│   ├── api.js             # Chamadas assíncronas (GET/POST) simulando API
│   └── app.js             # Manipulação de eventos da tela e do DOM
├── cypress/
│   └── e2e/
│       └── careflow.cy.js # Scripts de testes automatizados
├── index.html             # Tela principal da aplicação
└── README.md              # Documentações do sistema  