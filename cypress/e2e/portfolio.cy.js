describe('Portfolio Application', () => {

    it('successfully loads the home page', () => {
        cy.visit('http://localhost:5173')

        cy.contains('Welcome').should('be.visible')
    })

    it('navigates to the Contact page', () => {
        cy.visit('http://localhost:5173')

        cy.contains('a', 'Contact').click()

        cy.url().should('include', '/contact')

        cy.contains('h1', 'Contact Me').should('be.visible')
    })

})