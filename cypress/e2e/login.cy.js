describe('Página de Login', () => {
    beforeEach(() =>{
        cy.visit('https://adopet-frontend-cypress.vercel.app');
        cy.get('[data-test="login-button"]').click();
    })
  it('Acessar tela de login através do ícone de mensagem e autenticar login', () => {
        cy.login('josy@hotmail.com','Senha12345');
  })
});