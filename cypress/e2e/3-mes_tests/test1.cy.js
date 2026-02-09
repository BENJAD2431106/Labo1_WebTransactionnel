describe('Coding session', () => {
    it('clicks on a link on the lab', () => {
      cy.visit('http://127.0.0.1:5500/index.html')
      cy.get(':nth-child(1) > .nav-link')          
      .click()
      cy.url().should('include', '/blog.html')
    })
    it('clicks on a link on the lab', () => {
        cy.visit('http://127.0.0.1:5500/blog.html')
        cy.get(':nth-child(1) > .nav-link')          
        .click()
        cy.url().should('include', '/index.html')
      })
})  