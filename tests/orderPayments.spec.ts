import { test } from "../customFixtures/eCommerceFixture"
import { eCommerceAPI } from '../helpers/eCommerceAPI';
import { credentials } from '../constants/credentialData';
import { URLConstants } from "../constants/urlConstants";
const api = new eCommerceAPI();

test('TC-005: Add product to cart', {tag: '@smoke'}, async ({ page,request,eCommerceLogin,eCommerceDashBoard,eCommercePaymentMethod }) => {
test.info().annotations.push({ type: 'TestCase',description: 'Add Adidas product to cart'});
        // 1. Get credentials
    const user = credentials.LOGIN_001;
    // 2. Login through API
    const token = await api.loginAPI(request,user.Email,user.password);
    // 3. Store API token in browser local storage
    await page.addInitScript((value) => {window.localStorage.setItem('token', value);}, token);
    // 4. Navigate to application
    await page.goto(URLConstants.clientURL);
    
    await eCommerceDashBoard.selectProduct('ADIDAS ORIGINAL');
    await eCommerceDashBoard.navigateCardtoPayment();
    await eCommercePaymentMethod.selectCreditCardNumber('4111111111111111');
    await eCommercePaymentMethod.selectExpiryMonth('12');
    await eCommercePaymentMethod.selectExpiryDate('29');
    await eCommercePaymentMethod.enterCVV('123');
    await eCommercePaymentMethod.enterNameOnCard('John Doe');
    await eCommercePaymentMethod.applyValidCoupon('rahulshettyacademy');
    await eCommercePaymentMethod.validateCheckoutEmail('LOGIN_001');
    await eCommercePaymentMethod.selectCountry('India');
     // Get recently created order ID
    const orderId = await eCommercePaymentMethod.getCreatedOrderId();
    console.log("Created Order ID:", orderId);
    // Download CSV
    await eCommercePaymentMethod.downloadOrderCSV();
    // Navigate to Orders History and validate order ID
    await eCommercePaymentMethod.validateOrderHistory(orderId);
    // Click first View button and validate product page order ID
    await eCommercePaymentMethod.validateProductOrderId(orderId);
});

test('TC-006: Add multiple products to cart', {tag: '@regression'}, async ({ page,request,eCommerceLogin,eCommerceDashBoard,eCommercePaymentMethod }) => {
test.info().annotations.push({ type: 'TestCase',description: 'Add multiple Adidas products to cart'});
    const user = credentials.LOGIN_001;
    const token = await api.loginAPI(request,user.Email,user.password);
    await page.addInitScript((value) => {window.localStorage.setItem('token', value);}, token);
    await page.goto(URLConstants.clientURL);

    
    await eCommerceDashBoard.selectProduct('ZARA COAT 3');
     await eCommerceDashBoard.selectProduct('iphone 13 pro');
    await eCommerceDashBoard.navigateCardtoPayment();
    await eCommercePaymentMethod.selectCreditCardNumber('4111111111111111');
    await eCommercePaymentMethod.selectExpiryMonth('12');
    await eCommercePaymentMethod.selectExpiryDate('29');
    await eCommercePaymentMethod.enterCVV('123');
    await eCommercePaymentMethod.enterNameOnCard('John Doe');
    await eCommercePaymentMethod.applyValidCoupon('rahulshettyacademy');
    await eCommercePaymentMethod.validateCheckoutEmail('LOGIN_001');
    await eCommercePaymentMethod.selectCountry('India');
     // Get recently created order ID
    const orderIds = await eCommercePaymentMethod.getCreatedOrderIds();
    console.log("Created Order IDs:", orderIds);
    // Download CSV
    await eCommercePaymentMethod.downloadOrderCSV();
    // Navigate to Orders History and validate order ID
    await eCommercePaymentMethod.validateOrderHistorys(orderIds);
    // Click first View button and validate product page order ID
    await eCommercePaymentMethod.validateProductOrderIds(orderIds);
});

test('TC-007: Add products to cart by viewing cart', {tag: '@regression'}, async ({ page,request,eCommerceLogin,eCommerceDashBoard,eCommercePaymentMethod }) => {
test.info().annotations.push({ type: 'TestCase',description: 'To Verify the view and buy now functionality for adding products to cart by viewing cart'});
        // 1. Get credentials
    const user = credentials.LOGIN_001;
    // 2. Login through API
    const token = await api.loginAPI(request,user.Email,user.password);
    // 3. Store API token in browser local storage
    await page.addInitScript((value) => {window.localStorage.setItem('token', value);}, token);
    // 4. Navigate to application
    await page.goto(URLConstants.clientURL);

    await eCommerceDashBoard.selectProductAndClickView('ZARA COAT 3');
    await eCommerceDashBoard.navigateviewtoPayment();

    await eCommercePaymentMethod.selectCreditCardNumber('4111111111111111');
    await eCommercePaymentMethod.selectExpiryMonth('12');
    await eCommercePaymentMethod.selectExpiryDate('29');
    await eCommercePaymentMethod.enterCVV('123');
    await eCommercePaymentMethod.enterNameOnCard('John Doe');
    await eCommercePaymentMethod.applyValidCoupon('rahulshettyacademy');
    await eCommercePaymentMethod.validateCheckoutEmail('LOGIN_001');
    await eCommercePaymentMethod.selectCountry('India');
     // Get recently created order ID
    const orderId = await eCommercePaymentMethod.getCreatedOrderId();
    console.log("Created Order ID:", orderId);
    // Download CSV
    await eCommercePaymentMethod.downloadOrderCSV();
    // Navigate to Orders History and validate order ID
    await eCommercePaymentMethod.validateOrderHistory(orderId);
    // Click first View button and validate product page order ID
    await eCommercePaymentMethod.validateProductOrderId(orderId);

});

test('TC-008: Verify delete functionality', {tag: '@regression'}, async ({page,request, eCommerceDashBoard}) => {
    test.info().annotations.push({type: 'TestCase',description: 'To Verify the delete functionality for products in the cart'});
    // 1. Get credentials
    const user = credentials.LOGIN_001;
    // 2. Login through API
    const token = await api.loginAPI(request,user.Email,user.password);
    // 3. Store API token in browser local storage
    await page.addInitScript((value) => {window.localStorage.setItem('token', value);}, token);
    // 4. Navigate to application
    await page.goto(URLConstants.clientURL);
    // 5. Select product
    await eCommerceDashBoard.selectProduct('ZARA COAT 3');
    // 6. Verify delete functionality
    await eCommerceDashBoard.verifyDeleteProduct();
});