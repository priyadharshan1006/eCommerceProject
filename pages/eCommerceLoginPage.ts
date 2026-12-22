import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../helpers/playwright";
import { credentials } from "../constants/credentialData";
import { expect } from "playwright/test";
import { URLConstants } from "../constants/urlConstants";
import { selectors } from "./selectors";

export class eCommerceLoginPage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

 public async eCommerceLogin(role: string) {

    const user = credentials[role as keyof typeof credentials];
    if (!user) { throw new Error(`Invalid credential role: ${role}`);}
    const { Email, password } = user;
    await this.loadApplication(URLConstants.adminURL);
    if (this.page.url().includes('/auth/login')) {
        await this.type(selectors.login.Email, "Email", Email);
        await this.type(selectors.login.Password, "Password", password);
        await this.click(selectors.login.Loginbutton, "Login button", "click");
        await expect(this.page).toHaveURL(URLConstants.expectedDashboardURL);

        //await this.validateElementVisibility(selectors.dashboard.homeButton, "Home button" );
    } else {
        console.log("Login page is Skipped");
    }
}
public async eCommerceInvalidLogin(role: string) {
     const user = credentials[role as keyof typeof credentials];
     if (!user) { throw new Error(`Invalid credential role: ${role}`);}
    const { Email, password } = user;
    await this.loadApplication(URLConstants.adminURL);
    if (this.page.url().includes('/auth/login')) {
        await this.type(selectors.login.Email, "Email", Email);
        await this.type(selectors.login.Password, "Password", password);
        await this.click(selectors.login.Loginbutton, "Login button", "click");
        await this.validateElementVisibility(selectors.login.incorrectToastMeassage, "Incorrect email or password" );
}}

public async eCommerceInvalidEmailLogin(role: string) {
     const user = credentials[role as keyof typeof credentials];
     if (!user) { throw new Error(`Invalid credential role: ${role}`);}
    const { Email, password } = user;
    await this.loadApplication(URLConstants.adminURL);
    if (this.page.url().includes('/auth/login')) {
        await this.type(selectors.login.Email, "Email", Email);
        await this.type(selectors.login.Password, "Password", password);
        await this.click(selectors.login.Loginbutton, "Login button", "click");
        await this.validateElementVisibility(selectors.login.incorrectEmailToastMeassage, "Invalid email address" );
}}

public async eCommerceInvalidPasswordLogin(role: string) {
     const user = credentials[role as keyof typeof credentials];
     if (!user) { throw new Error(`Invalid credential role: ${role}`);}
    const { Email, password } = user;
    await this.loadApplication(URLConstants.adminURL);
    if (this.page.url().includes('/auth/login')) {
        await this.type(selectors.login.Email, "Email", Email);
        await this.type(selectors.login.Password, "Password", password);
        await this.click(selectors.login.Loginbutton, "Login button", "click");
        await this.validateElementVisibility(selectors.login.incorrectPasswordToastMeassage, "Invalid password" );
}}
}