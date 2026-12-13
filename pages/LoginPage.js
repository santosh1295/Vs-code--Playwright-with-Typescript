class LoginPage{
    constructor(page) {
        // Store the page object    
        this.page = page;

        // Define locators for the login page elements
        this.userName = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    

    //open website
    async openWebsite() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    //Enter username
    async enterUsername(username) {
        await this.userName.fill(username);
    }

    //Enter password
    async enterPassword(password) {
        await this.password.fill(password);
    }

    //Click on login button
    async clickLoginButton() {
        await this.loginButton.click();
    }

    //Get error message
    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

    //Login to the application
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

   
}
 export default LoginPage;