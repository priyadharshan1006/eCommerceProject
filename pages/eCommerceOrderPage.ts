import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../helpers/playwright";
import { credentials } from "../constants/credentialData";
import { expect } from "playwright/test";
import { URLConstants } from "../constants/urlConstants";
import { selectors } from "./selectors";


export class eCommerceOrderPage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }


public async deleteAllOrders() {
    const orderRows = this.page.locator('tbody tr');
    while (await orderRows.count() > 0) {
        const previousCount = await orderRows.count();
        await orderRows.first().locator(selectors.orders.deleteOrderButton).click();
        await expect(orderRows).toHaveCount(previousCount - 1);}
    console.log('All orders deleted successfully');
}
}