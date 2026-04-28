describe("Posts App E2E", () => {

  beforeEach(() => {
    cy.visit("/")
  })

  // ✅ 1. Fetch & Display Posts
  it("should load and display posts in table", () => {
    // Page title visible
    cy.contains("Post Manager").should("be.visible")

    // Wait for posts to load (table rows)
    cy.get("table tbody tr")
      .should("exist")
      .and("have.length.greaterThan", 0)

    // Check at least one delete button exists
    cy.contains("Delete").should("be.visible")
  })


  // ✅ 2. Create New Post
  it("should create a new post and show it in UI", () => {
    // Open form
    cy.contains("Add New Post").click()

    // Fill form
    cy.get("#title").type("Cypress Test Post")
    cy.get("#body").type("This post was created using Cypress E2E test")

    // Submit
    cy.contains("Publish Post").click()

    // Verify new post appears
    cy.contains("Cypress Test Post").should("exist")
  })


  // ✅ 3. Delete Post
  it("should delete a post after confirmation", () => {
    // Accept browser confirm dialog
    cy.on("window:confirm", () => true)

    // Wait for posts
    cy.get("table tbody tr")
      .should("have.length.greaterThan", 0)

    // Capture initial count
    cy.get("table tbody tr").then(($rows) => {
      const initialCount = $rows.length

      // Delete first post
      cy.get("table tbody tr")
        .first()
        .within(() => {
          cy.contains("Delete").click()
        })

      // Verify count decreased
      cy.get("table tbody tr")
        .should("have.length.lessThan", initialCount)
    })
  })


  // ✅ 4. Cancel Delete (Important Edge Case)
  it("should NOT delete post if user cancels confirmation", () => {
    cy.on("window:confirm", () => false)

    cy.get("table tbody tr")
      .should("have.length.greaterThan", 0)

    cy.get("table tbody tr").then(($rows) => {
      const initialCount = $rows.length

      cy.get("table tbody tr")
        .first()
        .within(() => {
          cy.contains("Delete").click()
        })

      // Count should remain same
      cy.get("table tbody tr")
        .should("have.length", initialCount)
    })
  })


  // ✅ 5. Form Validation (Optional but Good)
  it("should not submit empty form", () => {
    cy.contains("Add New Post").click()

    // Submit without typing
    cy.contains("Publish Post").click()

    // Browser validation prevents submission
    cy.get("#title:invalid").should("exist")
  })

})