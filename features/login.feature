Feature: Login API Testing

  Scenario: Successful login with valid credentials
    Given user has valid login credentials
    When user sends a login request
    Then user should receive a success response

  Scenario: Login fails with missing password
    Given user has login credentials without password
    When user sends a login request
    Then user should receive an error response
