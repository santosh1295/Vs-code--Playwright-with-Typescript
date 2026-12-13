import{test,expect} from '@playwright/test';

test.describe.skip('Login Tests', () => {
    test('Verify the Login functionality', async ({ page }) => {
        console.log('valid login test executed');

    });

    test('Verify the Login functionality with invalid credentials', async ({ page }) => {
        console.log('invalid login test executed'); 

    });

});

test.describe('Product Tests', () => {
    test('Verify the Product Page functionality', async ({ page }) => {
        console.log('product test Page executed');
    });

    test('Add Product to Cart Test', async ({ page }) => {
        console.log('add product to cart test executed');
    });

    test('Remove Product from Cart Test', async ({ page }) => {
        console.log('remove product from cart test executed');
    });
});