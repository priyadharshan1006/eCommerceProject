import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../helpers/playwright";
import { credentials } from "../constants/credentialData";
import { expect } from "playwright/test";
import { URLConstants } from "../constants/urlConstants";
import { selectors } from "./selectors";

export class eCommercePaymentMethodPage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }
public async selectCreditCardNumber(CreditCardNumberField: string) {
    await this.type(selectors.products.CreditCardNumberField, "Credit Card Number", CreditCardNumberField);}

public async selectExpiryMonth(month: string) {
    await this.selectDropdown(selectors.products.expiryDropdown + ' >> nth=0', { label: month });}
public async selectExpiryDate(date: string) {
     await this.selectDropdown(selectors.products.expiryDropdown + ' >> nth=1',{ label: date })}

public async enterCVV(cvv: string) {
    await this.type(selectors.products.cvvField, "CVV Code", cvv);
}

public async enterNameOnCard(name: string) {
    await this.type(selectors.products.nameOnCardField, "Name on Card", name);  
}
public async applyValidCoupon(coupon: string) {
    await this.type(selectors.products.applyCouponField, "Apply Coupon", coupon);
    await this.click(selectors.products.applyCouponButton, "Apply Coupon button", "click"); 
    await this.validateElementVisibility(selectors.products.successCouponMessage, "Coupon Applied" );
}
public async validateCheckoutEmail(role: string) {

        // Get email from credentials
        const user = credentials[role as keyof typeof credentials];

        if (!user) {
            throw new Error(`Invalid credential role: ${role}`);
        }

        const expectedEmail = user.Email;

        // Get email displayed on checkout page
        const actualEmail = this.page.locator(selectors.products.emailAddress);

        // Compare actual email with expected email
        await expect(actualEmail).toHaveText(expectedEmail);

}
public async selectCountry(countryName: string) {
    const countryInput = this.page.locator(selectors.products.countryInput);
    // Type first 3 characters one by one
    await countryInput.pressSequentially(countryName.substring(0, 3), {delay: 200});
    // Find the exact country from suggestions
    const country = this.page.locator(selectors.products.countryOptions)
        .filter({   has: this.page.getByText(countryName, { exact: true }) });
    // Verify only one matching country is available
    await expect(country).toHaveCount(1);
    await expect(country).toBeVisible();
    // Select the country
    await country.click();
    // Verify selected country
    await expect(countryInput).toHaveValue(countryName);
}
public async getCreatedOrderId() {
    await this.click(selectors.products.placeOrderButton,"Place Order button",  "click"  );
    const orderId = this.page.locator(selectors.orders.orderId);
    await expect(orderId).toBeVisible();
    const id = (await orderId.textContent())?.replace(/\|/g, '').trim();
    if (!id) {
        throw new Error("Order ID is empty");}
    console.log("Created Order ID:", id);
    return id;
}
public async getCreatedOrderIds(): Promise<string[]> {
    await this.click(selectors.products.placeOrderButton,"Place Order button",  "click"  );
    const orderIds = this.page.locator(selectors.orders.orderId);
    await expect(orderIds.first()).toBeVisible();
    const ids = await orderIds.allTextContents();
    const createdOrderIds = ids.map(id =>
        id.replace(/\|/g, '').trim()
    );
    console.log("Created Order IDs:", createdOrderIds);
    return createdOrderIds;
}

public async downloadOrderCSV() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.locator(selectors.orders.downloadCSV).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('.csv');
}
public async validateOrderHistory(expectedOrderId: string) {
    await this.page.locator(selectors.orders.ordersHistory).click();
    const orderIds = this.page.locator(selectors.orders.orderIds);
    await expect(orderIds.first()).toHaveText(expectedOrderId);
}
public async validateOrderHistorys(expectedOrderIds: string[]) {
    await this.page.locator(selectors.orders.ordersHistory).click();
    for (const orderId of expectedOrderIds) {
        const order = this.page.locator(selectors.orders.orderIds)
            .filter({ hasText: orderId });
        await expect(order).toBeVisible();
        console.log(`Order ID validated: ${orderId}`);
    }
}
public async validateProductOrderId(expectedOrderId: string) {
    const viewButtons = this.page.locator(selectors.orders.viewButtons);
    await expect(viewButtons.first()).toBeVisible();
    await viewButtons.first().click();
    const productOrderId = this.page.locator(selectors.orders.productOrderId);
    await expect(productOrderId).toHaveText(expectedOrderId);
}
public async validateProductOrderIds(expectedOrderIds: string[]) {
    for (const orderId of expectedOrderIds) {
        // Find the row containing the specific Order ID
        const orderRow = this.page.getByRole('row').filter({
            has: this.page.getByText(orderId, { exact: true })
        });
        // Find View button inside that particular row
        const viewButton = orderRow.getByRole('button', { name: 'View' });
        await expect(viewButton).toBeVisible();
        // Click View
        await viewButton.click();
        // Validate Order ID on product details page
        const productOrderId = this.page.locator(selectors.orders.productOrderId);
        await expect(productOrderId).toHaveText(orderId);
        console.log(`Validated Order ID: ${orderId}`);
        // Return to Orders History
        await this.page.goBack();
        // Wait until the same order row is available again
        await expect(orderRow).toBeVisible();
    }
}
}
