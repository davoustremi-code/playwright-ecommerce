import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  // 1. Propriétés : la page + les locators
  readonly page: Page;
  readonly ShippingFirstNameImput: Locator;
  readonly ShippingLastNameImput: Locator;
  readonly ShippingMailInput: Locator;
  readonly ShippingPhoneInput: Locator;
  readonly ShippingAddressInput: Locator;
  readonly ShippingCityInput: Locator;
  readonly ShippingZipCodeInput: Locator;
  readonly ShippingSubmitButton: Locator;
  readonly PaymentCardNumberInput: Locator;
  readonly PaymentCardNameInput: Locator;
  readonly PaymentExpirationDateInput: Locator;
  readonly PaymentCvvInput: Locator;
  readonly PaymentSubmitButton: Locator;
  readonly OrderConfirmationCard: Locator;
  readonly OrderNumber: Locator;
  readonly loginRequiredTitle: Locator;
  readonly checkoutLoginButton: Locator;
  readonly checkoutBackToCartButton: Locator;

  // 2. Constructeur : on définit les locators
  constructor(page: Page) {
    this.page = page;
    this.ShippingFirstNameImput = page.getByTestId('shipping-firstname-input');
    this.ShippingLastNameImput = page.getByTestId('shipping-lastname-input');
    this.ShippingMailInput = page.getByTestId('shipping-email-input');
    this.ShippingPhoneInput = page.getByTestId('shipping-phone-input');
    this.ShippingAddressInput = page.getByTestId('shipping-address-input');
    this.ShippingCityInput = page.getByTestId('shipping-city-input');
    this.ShippingZipCodeInput = page.getByTestId('shipping-postalcode-input');
    this.ShippingSubmitButton = page.getByTestId('shipping-submit-button');
    this.PaymentCardNumberInput = page.getByTestId('payment-cardnumber-input');
    this.PaymentCardNameInput = page.getByTestId('payment-cardname-input');
    this.PaymentExpirationDateInput = page.getByTestId('payment-expiry-input');
    this.PaymentCvvInput = page.getByTestId('payment-cvv-input');
    this.PaymentSubmitButton = page.getByTestId('payment-submit-button');
    this.OrderConfirmationCard = page.getByTestId('order-confirmation-card');
    this.OrderNumber = page.getByTestId('order-number');
    this.loginRequiredTitle = page.getByRole('heading', { name: 'Connexion requise' });
    this.checkoutLoginButton = page.getByTestId('checkout-login-button');
    this.checkoutBackToCartButton = page.getByTestId('checkout-back-to-cart-button');
  }

  // 3. Méthodes : les actions
  async goto() {
    await this.page.goto('/checkout');
  
  }
  async fillFirstName(firstName: string) {
    await this.ShippingFirstNameImput.fill(firstName);
  }
  async fillLastName(lastName: string) {
    await this.ShippingLastNameImput.fill(lastName);
  }
  async fillMail(mail: string) {
    await this.ShippingMailInput.fill(mail);
  }
  async fillPhone(phone: string) {
    await this.ShippingPhoneInput.fill(phone);
  }
  async fillAddress(address: string) {
    await this.ShippingAddressInput.fill(address);
  }
  async fillCity(city: string) {
    await this.ShippingCityInput.fill(city);
  }
  async fillZipCode(zipCode: string) {
    await this.ShippingZipCodeInput.fill(zipCode);
  }
  async placeOrder() {
    await this.ShippingSubmitButton.click();
  }

  // Remplit le formulaire de livraison et valide
  async fillShippingForm(firstName: string, lastName: string, phone: string, address: string, city: string, zipCode: string) {
    await this.fillFirstName(firstName);
    await this.fillLastName(lastName);
    await this.fillPhone(phone);
    await this.fillAddress(address);
    await this.fillCity(city);
    await this.fillZipCode(zipCode);
    await this.placeOrder();
  }

  async fillPaymentCardNumber(cardNumber: string) {
    await this.PaymentCardNumberInput.fill(cardNumber);
  }
  async fillPaymentCardName(cardName: string) {
    await this.PaymentCardNameInput.fill(cardName);
  }

  async fillPaymentExpirationDate(expirationDate: string) {
    await this.PaymentExpirationDateInput.fill(expirationDate);
  }

  async fillPaymentCvc(cvc: string) {
    await this.PaymentCvvInput.fill(cvc);
  }

  // Remplit le formulaire de paiement et valide
  async fillPaymentForm(cardNumber: string, cardName: string, expirationDate: string, cvc: string) {
    await this.fillPaymentCardNumber(cardNumber);
    await this.fillPaymentCardName(cardName);
    await this.fillPaymentExpirationDate(expirationDate);
    await this.fillPaymentCvc(cvc);
    await this.submitPayment();
  }
  async submitPayment() {
    await this.PaymentSubmitButton.click();
  }

  async goToLogin() {
    await this.checkoutLoginButton.click();
  }
  async backToCart() {
    await this.checkoutBackToCartButton.click();
  }
}