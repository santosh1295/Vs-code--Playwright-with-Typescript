import{test,expect} from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';
import ShoppingCartPage from '../pages/ShoppingCartPage';

//Test 1- Verify Add product to cart
test('Verify Add product to cart', async ({page}) => {

    const login= new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new ShoppingCartPage(page);

    // Navigate to the login page
    await login.openWebsite();

    await login.login('standard_user', 'secret_sauce');

    // Verify that the user is logged in successfully
    await inventory.verifyUserLoggedIn();

    // Add a product to the cart
    await inventory.addToCart();

    // Verify that the product is added to the cart successfully
    await inventory.verifyProductAddedToCart();

});

//Test 2- Verify Remove product from cart
test('Verify Remove product from cart', async ({page}) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new ShoppingCartPage(page);

    // Navigate to the login page and log in
    await login.openWebsite();
    await login.login('standard_user', 'secret_sauce');
    await inventory.verifyUserLoggedIn();

    // Add a product and verify it appears in the cart
    await inventory.addToCart();
    await inventory.verifyProductAddedToCart();
    await inventory.openShoppingCart();
    

    // Remove the product and verify the cart is empty
    await cart.removeFromCart();
    await cart.verifyCartIsEmpty();

    // Log out from the application
    await cart.logout() ;
});
