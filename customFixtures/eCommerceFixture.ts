import { test as baseTest } from '@playwright/test'
import {eCommerceLoginPage} from "../pages/eCommerceLoginPage"
import { eCommerceDashBoardPage } from '../pages/eCommerceDashBoardPage';
import { eCommercePaymentMethodPage } from '../pages/eCommercePaymentMethodPage';
import { eCommerceOrderPage } from '../pages/eCommerceOrderPage';

type eCommerceFixture = {

    eCommerceLogin: eCommerceLoginPage;
    eCommerceDashBoard: eCommerceDashBoardPage;
    eCommercePaymentMethod: eCommercePaymentMethodPage;
    eCommerceOrder: eCommerceOrderPage;
}; 

 export const test = baseTest.extend<eCommerceFixture>({

 eCommerceLogin: async ({ page, context }, use) => {
        const eCommerceLogin = new eCommerceLoginPage(page, context);
       
        await use(eCommerceLogin);
    },
eCommerceDashBoard: async ({ page, context }, use) => {
        const eCommerceDashBoard = new eCommerceDashBoardPage(page, context);
       
        await use(eCommerceDashBoard);
    },
eCommercePaymentMethod: async ({ page, context }, use) => {
        const eCommercePaymentMethod = new eCommercePaymentMethodPage(page, context);
       
        await use(eCommercePaymentMethod);
    },
eCommerceOrder: async ({ page, context }, use) => {
        const eCommerceOrder = new eCommerceOrderPage(page, context);   
        await use(eCommerceOrder);
   },

 })