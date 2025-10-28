describe('Página de Cadastro', () => {
  beforeEach (() => { 
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="register-button"]').click();
  })
  it('Preencher os campos do formulário corretamente para cadastrar um novo usuario', () => {
    cy.cadastrar('Filo','filo@hotmail.com','Senha1234','Senha1234') 
   })
})