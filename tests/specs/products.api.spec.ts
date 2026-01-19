import { test, expect } from '@playwright/test';
import { ProductsApi } from '../api/clients/products.api';
import { Product } from '../api/models/product.model';

test.describe('Products API', () => {

  test('GET all products - should return non empty list', async ({ request }) => {
    const productsApi = new ProductsApi(request);

    const response = await productsApi.getAllProducts();
    expect(response.status()).toBe(200);

    const products: Product[] = await response.json();

    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });

  test('GET all products - validate product fields types', async ({ request }) => {
    const productsApi = new ProductsApi(request);
    const response = await productsApi.getAllProducts();

    const products: Product[] = await response.json();

    for (const product of products) {
      expect(typeof product.id).toBe('number');
      expect(typeof product.title).toBe('string');
      expect(typeof product.price).toBe('number');
      expect(typeof product.description).toBe('string');
      expect(typeof product.category).toBe('string');
      expect(product.image).toContain('http');
    }
  });

  test('GET all products - validate rating object', async ({ request }) => {
    const productsApi = new ProductsApi(request);
    const response = await productsApi.getAllProducts();

    const products: Product[] = await response.json();

    products.forEach(product => {
      expect(product.rating).toBeDefined();
      expect(typeof product.rating.rate).toBe('number');
      expect(typeof product.rating.count).toBe('number');
    });
  });

  test('GET all products - response time under 1s', async ({ request }) => {
    const productsApi = new ProductsApi(request);

    const startTime = Date.now();
    const response = await productsApi.getAllProducts();
    const duration = Date.now() - startTime;

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(1000);
  });

  test('GET products - invalid endpoint should return 404', async ({ request }) => {
    const productsApi = new ProductsApi(request);

    const response = await productsApi.getInvalidProductsEndpoint();
    expect(response.status()).toBe(404);
  });

  test('Create and update the same product', async ({ request }) => {
    //Create product
    const new_product = {
      id: 21,
      title: 'Test Product',
      price: 100.99,
      description: 'A product created during testing',
      category: 'testing',
      image: 'http://example.com"'
    };

    const createResponse = await request.post('https://fakestoreapi.com/products', { data: new_product });
    expect(createResponse.status()).toBe(201);
    const createdProduct: Product = await createResponse.json();
    console.log('Created Product:', createdProduct);
    console.log('New Product Data:', new_product);
    expect(createdProduct).toMatchObject(new_product);

    //Update product
    const productId = createdProduct.id;
    const updatedData = {
      title: 'Updated Test Product',
      price: 150.75
    };

    const updateResponse = await request.put(`https://fakestoreapi.com/products/${productId}`, { data: updatedData });
    expect(updateResponse.status()).toBe(200);
    const updatedProduct: Product = await updateResponse.json();
    expect(updatedProduct.title).toBe(updatedData.title);
    expect(updatedProduct.price).toBe(updatedData.price);
    console.log('Updated Product:', updatedProduct);
  });

});