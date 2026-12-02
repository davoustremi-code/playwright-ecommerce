import { Page, Locator } from '@playwright/test';

export class CartPage {
  // 1. Propriétés : la page + les locators
  readonly page: Page;
  readonly productName: Locator;
  readonly checkoutButton: Locator;
  readonly priceInCart: Locator;
  readonly cartTitle: Locator;
  readonly emptyCartTitle: Locator;
  readonly quantity: Locator;
  readonly increaseQuantityButton: Locator;
  readonly decreaseQuantityButton: Locator;
  readonly removeItemButton: Locator;
  readonly lineSubtotal: Locator;
  readonly clearCartButton: Locator;
  readonly subtotalLabel: Locator;
  readonly deliveryPrice: Locator;
  readonly totalPrice: Locator;
  readonly continueShoppingButton: Locator;
  readonly subtotalRow: Locator;
  readonly vatIncluded: Locator;
  readonly browseProductsButton: Locator;



  // 2. Constructeur : on définit les locators
  constructor(page: Page) {
    this.page = page;
    this.productName = page.locator('a').filter({ hasText: 'Clavier Mécanique RGB' });
    this.checkoutButton = page.getByRole('button', { name: 'Passer au paiement' });
    this.priceInCart = page.getByText('€ / unité');
    this.cartTitle = page.getByRole('heading', { name: 'Votre Panier' });
    this.emptyCartTitle = page.getByRole('heading', { name: 'Votre panier est vide' });
    this.quantity = page.getByTestId('quantity-4');
    this.increaseQuantityButton = page.getByTestId('increase-quantity-4');
    this.decreaseQuantityButton = page.getByTestId('decrease-quantity-4');
    this.removeItemButton = page.getByTestId('remove-item-4');
    this.lineSubtotal = page.locator('p.font-bold.text-lg');
    this.clearCartButton = page.getByTestId('clear-cart-button');
    this.subtotalLabel = page.getByText('Sous-total');
    this.deliveryPrice = page.getByText('Gratuite');
    this.totalPrice = page.locator('span.text-2xl.font-bold');
    this.continueShoppingButton = page.getByTestId('continue-shopping-button');
    this.subtotalRow = page.getByText('Sous-total').locator('..');
    this.vatIncluded = page.getByText('TVA incluse');
    this.browseProductsButton = page.getByTestId('browse-products-button');
  }

  // 3. Méthodes : les actions
  async goto() {
    await this.page.goto('/cart');

  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async increaseQuantity() {
    await this.increaseQuantityButton.click();
  }

  async decreaseQuantity() {
    await this.decreaseQuantityButton.click();
  }

  async removeProduct() {
    await this.removeItemButton.click();
  }

  async clearCart() {
    await this.clearCartButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async reloadPage() {
    await this.page.reload();
  }

}
