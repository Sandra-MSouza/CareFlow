describe('Testes E2E - CareFlow UX Beira de Leito', () => {
  
  beforeEach(() => {
    // Abre o arquivo index.html antes de cada teste
    cy.visit('./index.html');
  });

  it('Cenário 1: Deve carregar os dados corretos da Maria Silva Pereira via API', () => {
    // Aguarda o mock da API carregar e valida o nome na tela
    cy.get('#paciente-nome').should('contain', 'MARIA SILVA PEREIRA');
    cy.get('#paciente-rg').should('contain', '12.345.578');
  });

  it('Cenário 2: Deve exibir o banner de Alerta Crítico de Alergia de forma visível', () => {
    cy.get('#alerta-alergia')
      .should('be.visible')
      .and('contain', 'ALERTA: ALERGIA A PENICILINA E DERIVADOS');
  });

  it('Cenário 3: Deve renderizar os blocos de Sinais Vitais corretamente', () => {
    cy.get('.vitals-section').within(() => {
      cy.contains('PA: 120 x 80 mmHg').should('be.visible');
      cy.contains('FC: 85 bpm').should('be.visible');
    });
  });

  it('Cenário 4: Deve alterar o status para Executado ao confirmar a administração da medicação', () => {
    // Garante que começa como Pendente
    cy.get('#med-status').should('contain', 'Pendente');

    // Clica no botão de confirmação
    cy.get('#btn-confirmar').click();

    // Valida se o status mudou para Executado (após o delay da nossa API simulada)
    cy.get('#med-status').should('contain', 'Executado');
  });

  it('Cenário 5: Deve desabilitar o botão de confirmação ao clicar para evitar duplo registro', () => {
    // Clica no botão
    cy.get('#btn-confirmar').click();

    // Verifica se o texto mudou para processando e se o botão foi desativado
    cy.get('#btn-confirmar')
      .should('be.disabled')
      .and('have.text', 'PROCESSANDO...');
  });

});