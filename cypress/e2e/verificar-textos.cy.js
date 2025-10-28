describe('Página principal', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/')
  })
    it('Verificar se o title está no html', () => {
    cy.get('img[alt="Logo AdoPet"]').should('be.visible')
     })
    it('Verificar mensagem de texto Quem ama adota',() =>{
    cy.contains('p','Quem ama adota!').should('be.visible')
    })
});

 
