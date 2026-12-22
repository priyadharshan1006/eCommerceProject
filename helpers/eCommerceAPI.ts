import { APIRequestContext, expect } from '@playwright/test';
import { URLConstants } from '../constants/urlConstants';

export class eCommerceAPI {
    // API Login
    async loginAPI(request: APIRequestContext,email: string,password: string): Promise<string> {

        const response = await request.post(URLConstants.loginAPI, {
            data: {userEmail: email, userPassword: password}});
        expect(response.ok()).toBeTruthy();
        const responseBody = await response.json();
        const token = responseBody.token;
        if (!token) {
            throw new Error('Authentication token not received');
        }
        console.log('API Login Successful');
        return token;
    }
  
async createOrderAPI(request: APIRequestContext,token: string,country: string,productId: string): Promise<string> {
    
    const response = await request.post(URLConstants.createOrderAPI, {
        data: {orders: [{country: country,productOrderedId: productId}]},
        headers: {Authorization: token,'Content-Type': 'application/json'}});
    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json();
    const orderId = responseBody.orders?.[0];
    if (!orderId) {
        throw new Error('Order ID not received from Create Order API');
    }
    console.log('API Order Created:', orderId);
    return orderId;
}

}
