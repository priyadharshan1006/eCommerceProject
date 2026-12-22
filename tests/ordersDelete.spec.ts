import { test } from "../customFixtures/eCommerceFixture"
import { eCommerceAPI } from '../helpers/eCommerceAPI';
import { credentials } from '../constants/credentialData';
import { URLConstants } from "../constants/urlConstants";
const api = new eCommerceAPI();

test('Delete all orders',{tag: '@regression'}, async ({ page,request, eCommerceOrder }) => {
    test.info().annotations.push({ type: 'TestCase',description: 'Add Adidas product to cart'});
            // 1. Get credentials
        const user = credentials.LOGIN_001;
        // 2. Login through API
        const token = await api.loginAPI(request,user.Email,user.password);
        // 3. Store API token in browser local storage
        await page.addInitScript((value) => {window.localStorage.setItem('token', value);}, token);
        // 4. Navigate to application
        await page.goto(URLConstants.orderHistoryURL);
        await eCommerceOrder.deleteAllOrders();

});