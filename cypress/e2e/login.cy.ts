describe('Login Validation Suite', () => {

  // -------------------------------
  // TEST 1 — Username boş → hata
  // -------------------------------
  it('should show username error when username is empty', () => {
    cy.visit('http://localhost:5173/login')

    // Password doldur, username boş kalsın
    cy.get('#password').type('1234')

    cy.contains('LOGIN').click()

    cy.contains('Username must be filled').should('exist')
  })

  // -------------------------------
  // TEST 2 — Password boş → hata
  // -------------------------------
  it('should show password error when password is empty', () => {
    cy.visit('http://localhost:5173/login')

    // Username doldur, password boş kalsın
    cy.get('#username').type('demo')

    cy.contains('LOGIN').click()

    cy.contains('Password must be filled').should('exist')
  })

  // -------------------------------
  // TEST 3 — İki alan da boş → iki hata
  // -------------------------------
  it('should show both username and password errors when both are empty', () => {
    cy.visit('http://localhost:5173/login')

    cy.contains('LOGIN').click()

    cy.contains('Username must be filled').should('exist')
    cy.contains('Password must be filled').should('exist')
  })

  // -------------------------------
  // TEST 4 — Yanlış bilgiler → server error
  // -------------------------------
  it('should show form error when credentials are incorrect', () => {
    cy.visit('http://localhost:5173/login')

    cy.get('#username').type('wrong')
    cy.get('#password').type('wrong')

    cy.contains('LOGIN').click()

    cy.contains('Invalid username or password').should('exist')
  })

  // -------------------------------
  // TEST 5 — Doğru bilgiler → başarılı login
  // -------------------------------
  it('should login successfully with correct credentials and redirect to board', () => {
    cy.visit('http://localhost:5173/login')

    cy.get('#username').type('demo')
    cy.get('#password').type('1234')

    cy.contains('LOGIN').click()

    cy.url().should('include', '/board')
  })

})
