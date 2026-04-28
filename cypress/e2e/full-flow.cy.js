describe("Full App Flow", () => {

  it("should login, create post, delete post, and logout", () => {

    // 🔹 Visit app (your login is on "/")
    cy.visit("/")

    // 🔹 Login (use SAME working creds as your auth test)
    cy.contains("Welcome Back").should("be.visible")

    cy.get("#email").type("eve.holt@reqres.in")
    cy.get("#password").type("cityslicka")

    cy.contains("Sign In").click()

    // 🔹 Wait for dashboard / posts page
    cy.contains("Logout").should("be.visible")
    cy.contains("Post Manager").should("be.visible")

    // 🔹 Wait for posts to load
    cy.get("table tbody tr")
      .should("exist")
      .and("have.length.greaterThan", 0)

    // 🔹 Create Post
    cy.contains("Add New Post").click()

    cy.get("#title").type("E2E Post")
    cy.get("#body").type("Created in full flow test")

    cy.contains("Publish Post").click()

    // 🔹 Verify post added
    cy.contains("E2E Post").should("exist")

    // 🔹 Delete Post
    cy.on("window:confirm", () => true)

    // Find row containing our post
    cy.contains("E2E Post")
      .closest("tr")   // ✅ FIXED (better than parent)
      .within(() => {
        cy.contains("Delete").click()
      })

    // 🔹 Verify deletion
    cy.contains("E2E Post").should("not.exist")

    // 🔹 Logout
    cy.contains("Logout").click()

    // 🔹 Back to login page
    cy.contains("Welcome Back").should("be.visible")
  })

})