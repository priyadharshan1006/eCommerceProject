
import { test } from '../customFixtures/eCommerceFixture';
import { expect } from '@playwright/test';
import { eCommerceAPI } from '../helpers/eCommerceAPI';
import { credentials } from '../constants/credentialData';
import { URLConstants } from '../constants/urlConstants';


const api = new eCommerceAPI();

test('TC-009: Login using API and navigate to Dashboard',{tag: ['@smoke', '@api']}, async ({ page, request }) => {
    // Get credentials
    const user = credentials.LOGIN_001;
    // Login through API
    const token = await api.loginAPI(request,user.Email,user.password);
    // Store token in browser local storage
    await page.addInitScript((value) => {window.localStorage.setItem('token', value);}, token);
    // Navigate to application
    await page.goto(URLConstants.clientURL);
    // Validate dashboard
    await expect(page).toHaveURL(/#\/dashboard\/dash/);
    console.log('Successfully logged in using API');
});

test('TC-010: Create order through API and validate in UI', {tag: ['@regression', '@api']}, async ({page,request,eCommercePaymentMethod}) => {

    // 1. Get credentials
    const user = credentials.LOGIN_001;
    // 2. Login through API
    const token = await api.loginAPI(request,user.Email,user.password);

    // 3. Create order through API
    const orderId = await api.createOrderAPI(request,token,'Cuba','6960eac0c941646b7a8b3e68');

    // 4. Store token in local storage
    await page.addInitScript((value) => {window.localStorage.setItem('token', value);}, token);

    // 5. Navigate to application without UI login
    await page.goto(URLConstants.clientURL);

    await expect(page).toHaveURL(/#\/dashboard\/dash/);

    // 6. Validate order in order history
    await eCommercePaymentMethod.validateOrderHistorys([orderId]);

    // 7. Validate order details
    await eCommercePaymentMethod.validateProductOrderIds([orderId]);

});
