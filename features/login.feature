Feature: Login functionality

@smoke
@regression
Scenario: Successful login with valid credentials
    Given user is on SauceDemo login page
    When user logs in with valid credentials
    Then user should be redirected to products page


@regression
Scenario Outline: Unsuccessful login with invalid credentials
    Given user is on SauceDemo login page
    When user logs in with invalid credentials "<username>" and "<password>"
    Then user should see an "<error_message>" indicating invalid login
    
  Examples: Example name
      | username        | password    | error_message                                                             |
      | invalid_user1   | wrong_pass1 | Epic sadface: Username and password do not match any user in this service |
      | invalid_user2   | wrong_pass2 | Epic sadface: Username and password do not match any user in this service |
      | locked_out_user | secret_sauce| Epic sadface: Sorry, this user has been locked out.                       |