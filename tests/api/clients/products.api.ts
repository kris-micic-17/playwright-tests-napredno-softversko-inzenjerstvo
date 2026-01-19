import { APIRequestContext } from '@playwright/test';

export class ProductsApi {
  constructor(private request: APIRequestContext) {}

  async getAllProducts() {
    return this.request.get('https://fakestoreapi.com/products');
  }

  async getInvalidProductsEndpoint() {
    return this.request.get('https://fakestoreapi.com/productsss');
  }
  
}
