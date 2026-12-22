import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../helpers/playwright";
import { credentials } from "../constants/credentialData";
import { expect } from "playwright/test";
import { URLConstants } from "../constants/urlConstants";
import { selectors } from "./selectors";


export class eCommerceDashBoardPage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }
public async selectProduct(productName: string) {

        const product = this.page.locator(selectors.products.productCard)
            .filter({has: this.page.locator(selectors.products.productName, {hasText: productName})});
        await expect(product).toHaveCount(1);
        await product.locator(selectors.products.addToCartButton).click();
        await this.validateElementVisibility(selectors.products.addedToCartToastMessage, "Product Added To Cart" );
        }

public async selectProductAndClickView(productName: string) {

        const product = this.page.locator(selectors.products.productCard)
            .filter({has: this.page.locator(selectors.products.productName, {hasText: productName})});
        await expect(product).toHaveCount(1);
        await product.locator(selectors.products.viewCartButton).click();
       
        }

public async navigateCardtoPayment() {
    await this.click(selectors.products.cart, "cart button", "click");
    await expect(this.page).toHaveURL(URLConstants.expectedAddToCartURL);
     await this.click(selectors.products.checkoutButton, "Checkout button", "click");
}

public async navigateviewtoPayment() {
 await this.click(selectors.products.AddtoCartButtonInViewPage, "Add to Cart button", "click");
   await this.validateElementVisibility(selectors.products.addedToCartToastMessageInViewPage, "Product Added To Cart" );
    await this.click(selectors.products.cart, "cart button", "click");
    await this.click(selectors.products.buyNowButton, "Buy Now button", "click");
}
public async verifyDeleteProduct() {
    await this.click(selectors.products.cart, "cart button", "click");
    await expect(this.page).toHaveURL(URLConstants.expectedAddToCartURL);
     await this.click(selectors.products.deleteProductButton, "Delete Product button", "click");   
      await this.validateElementVisibility(selectors.products.noProductsMessage, "No Products in Your Cart !" );
}
}

