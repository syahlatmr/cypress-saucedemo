context('Sauce Demo Testing', function () {
  describe('Login Tests', function () {
    this.beforeEach(function () {
      cy.viewport(1920, 1080)
      cy.visit('https://www.saucedemo.com/')
    })

    const loginTestCases = [
      {
        name: 'Success - Standard User',
        username: 'standard_user',
        password: 'secret_sauce',
        shouldSucceed: true,
        expectedUrl: '/inventory.html'
      },
      {
        name: 'Wrong password',
        username: 'standard_user',
        password: 'wrong_password',
        shouldSucceed: false,
        expectedError: 'Epic sadface: Username and password do not match any user in this service'
      },
      {
        name: 'Empty username',
        username: '',
        password: 'secret_sauce',
        shouldSucceed: false,
        expectedError: 'Username is required'
      },
      {
        name: 'Empty password',
        username: 'standard_user',
        password: '',
        shouldSucceed: false,
        expectedError: 'Password is required'
      },
      {
        name: 'Both fields empty',
        username: '',
        password: '',
        shouldSucceed: false,
        expectedError: 'Username is required'
      }
    ]

    loginTestCases.forEach((testCase) => {
      it(testCase.name, function () {
        if (testCase.username) {
          cy.get('[data-test="username"]').type(testCase.username)
        }
        if (testCase.password) {
          cy.get('#password').type(testCase.password)
        }

        cy.get('#login-button').click()

        if (testCase.shouldSucceed) {
          cy.url().should('include', testCase.expectedUrl)
          cy.get('.title').should('be.visible')
        } else {
          cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', testCase.expectedError)
        }
      })
    })
  })
})