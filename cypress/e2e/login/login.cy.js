describe("Cypress login tests", () => {


    //OK 1. Valid Login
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
        cy.url().should("include", "/dashboard/home")
        cy.get("a.nav-link.active>span").should("contain", 'INICIO')
        cy.get("img.logo").should("be.visible")
        cy.get("span:contains('Cotizaciones')").should("be.visible")
        cy.get("p:contains('conversión')").should("be.visible")
        cy.wait(1000)
        cy.get("#profileImageSmall").click()
        cy.wait(500)
        cy.get("a:contains('Cerrar Sesión')").click()
    })


    //OK 2. Invalid Password
    it("Do login with a invalid password", () => {

        cy.origin('https://coopeuchlogin.exihub.com', () => {
            cy.visit("https://portal-agente-coopeuch-newportal.azurewebsites.net/")
            cy.wait(2000)
            cy.get("#username").type("ignacio.sixto@eilatam.com")
            cy.get("#password").type("loquesea")
            cy.get("button:contains('Iniciar sesión')").click()
            cy.wait(1000)
            cy.get("span#error-element-password").should("be.visible")
        })
    })


    //OK 3. Invalid Username/Email
    it("Do login with a invalid password", () => {

        cy.origin('https://coopeuchlogin.exihub.com', () => {
            cy.visit("https://portal-agente-coopeuch-newportal.azurewebsites.net/")
            cy.wait(2000)
            //random with multiples users don't block user account
            const Users = [
                "pedrito.lospalotes@hotmail.com",
                "ignacio345@hotmail.com",
                "sergioplaza22@gmail.com",
                "leo2santos@gmail.com",
                "pedrocamarillo2002@gmail.com",
                "gransamaritana22@hotmail.com",
                "invasor@microsoft.com",
            ]
            const randomPrefix = Math.random().toString(16).substring(2, 5);
            let idx = Math.floor(Math.random() * (Users.length - 0 + 1));
            cy.get("#username").type(randomPrefix + "." + Users[idx])
            cy.get("#password").type("loquesea")
            cy.get("button:contains('Iniciar sesión')").click()
            cy.wait(1000)
            cy.get("span#error-element-password").should("be.visible")
        })
    })

    // NO terminado, el mensaje parece no estar dentro del html
    it("Empty Fields", () => {

        cy.origin('https://coopeuchlogin.exihub.com', () => {
            cy.visit("https://portal-agente-coopeuch-newportal.azurewebsites.net/")
            cy.wait(2000)
            //cy.get("#username").type("ignacio.sixto@eilatam.com")
            //cy.get("#password").type("loquesea")
            cy.get("button:contains('Iniciar sesión')").click()
            cy.wait(1000)
            //cy.get("span:contains('Completa')").should("be.visible")
        })
    })



    //Empty Password y Empty Username/Email deben tener el mismo problema

    // 7. Password Masking it's not posible

    // 8. Forgot Password Link
    it("Forgot Password Link", () => {

        cy.origin('https://coopeuchlogin.exihub.com', () => {
            cy.visit("https://portal-agente-coopeuch-newportal.azurewebsites.net/")
            cy.wait(2000)
            cy.get("a:contains('¿Olvidó su contraseña?')").click()
            cy.wait(1000)
            cy.get("img#prompt-logo-center").should("be.visible")
            cy.get("button:contains('Continuar')").should("be.visible")
            cy.get("h1").should("contain.text", "¿Olvidó su contraseña?")
            cy.get("p#aria-description-text").should("contain.text", "restablecer")
        })

    })



    // 9. Remember Me Functionality option is not available


    // 10. Account Lockout After Multiple Failed Attempts
    //OK
    it("Account Lockout After Multiple Failed Attempts", () => {
        cy.visit("https://portal-agente-coopeuch-newportal.azurewebsites.net/")
        cy.origin('https://coopeuchlogin.exihub.com', () => {
            cy.wait(2000)
            cy.get("#username").type("ellobo@eilatam.com")
            cy.get("#password").type("@Rimpanto123")
            cy.get("button:contains('Iniciar sesión')").click()
            cy.wait(3000)

            //let texto = document.querySelector('div#prompt-alert>p').innerText;
            //alert("ok")

            for (var i = 0; i < 10; i++) {
                cy.get("body").then(($body) => {
                    if (!$body.find('div#prompt-alert>p').length) {
                        cy.get("#password").type("@Rimpanto123")
                        cy.get("button:contains('Iniciar sesión')").click()
                        cy.wait(3000)
                    }
                });
            }

            cy.get("p").should("contains.text", "bloqueada")

        })
    })

    //11. UI/UX Checks

    // pending if it options are in cloud version

    //12. Login with Enter Key
    //OK
    it("Login with Enter Key", () => {

        cy.origin('https://coopeuchlogin.exihub.com', () => {
            cy.visit("https://portal-agente-coopeuch-newportal.azurewebsites.net/")
            cy.wait(2000)
            cy.get("#username").type("ignacio.sixto@eilatam.com")
            cy.get("#password").type("@Rimpanto123{enter}")
            cy.wait(3000)

        })

        cy.get("p.figma-card-title").should("contain.text", "Polizas")
        cy.get("span:contains('Cotizaciones')").should("be.visible")
        cy.get("p:contains('conversión')").should("be.visible")
        cy.get("a.nav-link.active>span:contains('INICIO')").should("be.visible")
    })

})
