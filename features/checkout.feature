Feature: Checkout process

    @regression
    Scenario: Successful checkout flow
        Given user is on SauceDemo login page
        And user logs in with valid credentials
        When the user has added backpack and bike light items to the cart
        And the user navigates to the cart
        And backpack and bike light items are present in the cart
        And the user clicks on checkout button
        And the user enters valid personal information
        And the user is on the overview page
        And backpack and bike light items are present in the overview list
        And the user clicks on finish button
        Then user is on checkout complete page
        And the user should see an order confirmation message


    @regression
    @run
    Scenario: Validate invalid personal information during checkout
         Given user is on SauceDemo login page
         And user logs in with valid credentials
         When the user has added backpack and bike light items to the cart
         And the user navigates to the cart
         And backpack and bike light items are present in the cart
         And the user clicks on checkout button
         And the user enters empty personal information
         Then the user stays on the personal information page

    @regression
    @run
    ### Failed on purpose, to demostrate test failure reporting ###
    Scenario: Validate tax value on overview page during checkout
        Given user is on SauceDemo login page
        And user logs in with valid credentials
        When the user has added backpack and bike light items to the cart
        And the user navigates to the cart
        And backpack and bike light items are present in the cart
        And the user clicks on checkout button
        And the user enters valid personal information
        And the user is on the overview page
        Then validate tax value is "5.20" is on the overview page      
