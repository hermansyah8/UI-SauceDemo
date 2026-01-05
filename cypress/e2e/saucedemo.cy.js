describe('UI Automation Sauce Demo', () => {
  const users = [
    'standard_user',
    'problem_user',
    'performance_glitch_user',
    'error_user',
    'visual_user'
  ]

  users.forEach((username) => {
    it(`[Positive] Login sukses dengan user ${username}`, () => {
      cy.visit('https://www.saucedemo.com/')
      cy.get('#user-name').type(username)
      cy.get('#password').type('secret_sauce')
      cy.get('#login-button').click()
      cy.contains('Swag Labs').should('be.visible')
    })
  })

  it('[Negative] Login dengan username salah', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type(users[0] + 'aa')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('.error-message-container').should('be.visible')
  })

  it('[Negative] Login dengan password salah', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type(users[0])
    cy.get('#password').type('invalid')
    cy.get('#login-button').click()
    cy.get('.error-message-container').should('be.visible')
  })

  it('[Negative] Login dengan username kosong', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#password').type('invalid')
    cy.get('#login-button').click()
    cy.get('.error-message-container').should('be.visible')
  })

  it('[Negative] Login dengan password kosong', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type(users[0])
    cy.get('#login-button').click()
    cy.get('.error-message-container').should('be.visible')
  })

  it('[Negative] Login dengan username dan password kosong', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#login-button').click()
    cy.get('.error-message-container').should('be.visible')
  })
})