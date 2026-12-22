export const selectors = {

login: {
    Email: "#userEmail",    
    Password: "#userPassword",
    Loginbutton: "#login",
    Registerlink: '"a[routerlink=""/auth/register""]"',
    Forgotpassword: ".forgot-password-link",
    incorrectToastMeassage: '//div[@aria-label="Incorrect email or password."]',
    incorrectEmailToastMeassage: '//div[text()="*Enter Valid Email"]',
    incorrectPasswordToastMeassage: '//div[text()="*Password is required"]'

},
dashboard: {
    homeButton: 'HOME',
     },
      products: {
        productCard: '.card-body',
        productName: 'h5 b',
        addToCartButton: 'button:has-text("Add To Cart")',
        addedToCartToastMessage: '//div[@aria-label="Product Added To Cart"]',
        addedToCartToastMessageInViewPage: '//div[@aria-label="Product Added To Cart"]',
        cart: '//button[@class="btn btn-custom"]//i[@class="fa fa-shopping-cart"]',
        buyNowButton: '//button[text()="Buy Now"]',
        
        deleteProductButton: '//i[@class="fa fa-trash-o"]',
        noProductsMessage: "//h1[text()='No Products in Your Cart !']",

        checkoutButton: '//button[text()="Checkout"]',
        viewCartButton: '//button[text()=" View"]',
        AddtoCartButtonInViewPage: "//button[normalize-space()='Add to Cart']",

        CreditCardNumberField: '//div[text()="Credit Card Number "]/following-sibling::input[@class="input txt text-validated"]',
        cvvField: '//div[text()="CVV Code "]/following-sibling::input',
        nameOnCardField: '//div[text()="Name on Card "]/following-sibling::input',
        applyCouponField: '//div[text()="Apply Coupon "]/following-sibling::input',
        successCouponMessage: '//p[text()="* Coupon Applied"]',
        invalidCouponMessage: '//p[text()="* Invalid Coupon"]',
        applyCouponButton: '//button[text()="Apply Coupon"]',
        expiryDropdown: 'select.input.ddl',
        emailAddress: '.user__name label',
        countryInput: 'input[placeholder="Select Country"]',
        countryOptions: 'button.ta-item',
        placeOrderButton: '//a[text()="Place Order "]',
    
    },
    orders: {
    orderId: '//label[@class="ng-star-inserted"]',
    downloadCSV: '//button[text()="Click To Download Order Details in CSV"]',
    ordersHistory: '//label[text()=" Orders History Page "]',
    orderIds: '//th[@scope="row"]',
    viewButtons: '//button[text()="View"]',
    productOrderId: '//div[@class="col-text -main"]',

    deleteOrderButton: "//button[text()='Delete']"

}


}