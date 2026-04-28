describe("Auth Flow", () => {

  it("should login successfully", () => {
    cy.visit("/")

    // Check if we are on the login page
    cy.contains("Welcome Back").should("be.visible")

    cy.get("#email").type("eve.holt@reqres.in")
    cy.get("#password").type("cityslicka")

    cy.contains("Sign In").click()

    // After login, should see dashboard elements
    cy.contains("Logout").should("be.visible")
    cy.contains("Posts").should("be.visible")
    
    // Test logout
    cy.contains("Logout").click()
    cy.contains("Welcome Back").should("be.visible")
  })

})