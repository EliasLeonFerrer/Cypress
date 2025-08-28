describe("Cypress login tests", () => {

    //OK 
    it("Valid Login - Do login with a valid User", () => {
        cy.visit("https://portal-agente-coopeuch-newportal.azurewebsites.net/")
        cy.origin('https://coopeuchlogin.exihub.com', () => {
            cy.wait(1000)
            cy.get("#username").type("ignacio.sixto@eilatam.com")
            cy.get("#password").type("@Rimpanto123")
            cy.get("button:contains('Iniciar sesión')").click()
            cy.wait(3000)
        })
        cy.get("p.figma-card-title").should("contains.text", "Polizas")

        cy.get("input.search-input.ng-untouched.ng-pristine.ng-valid").type("pedro")
        cy.get("li.text-primary.ps-0.dropdown-item>a.text-decoration-none").should("contains.text", "Pedro, Ramos, 18853068-0")
        cy.wait(1000)
        cy.get("input.search-input.ng-valid").clear()
        cy.get("input.search-input.ng-valid").type("18853068-0")
        cy.get("li.text-primary.ps-0.dropdown-item>a.text-decoration-none").should("contains.text", "Pedro, 18853068-0")
        cy.wait(3000)
        cy.get("#profileImageSmall").click()
        cy.wait(1500)
        cy.get("a:contains('Cerrar Sesión')").click()
    })
    
})
