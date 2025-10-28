describe('Api Adopet', () => {

    it('Nome do perfil', () =>{
         cy.request({
            method: 'GET' ,
            url: 'https://adopet-api-i8qu.onrender.com/adotante/perfil/cecfb73c-d91c-424b-8280-1eb7cb75fc9d',
            headers: Cypress.env()

        }).then((res) =>{
            expect(res.status).to.be.equal(200)
            expect(res.body).is.not.empty
            expect(res.body).to.have.property('perfil')
            expect(res.body.perfil.nome).to.be.equal('Maria Aparecida')
        })
     })
})

   


