import { test, expect } from '../fixtures/fixtures';
import {fakerFR as faker} from '@faker-js/faker';


test('Parcours achat : depuis inscription jusqua validation commande', { tag: '@smoke' },async ({ HomePage, AuthentificationPage, CatalogPage, ProductDetailPage, CartPage, HeaderComponent, CheckoutPage }) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const fullName = `${firstName} ${lastName}`;
    const email = faker.internet.email().toLowerCase();
    const phone = faker.phone.number();
    const address = faker.location.streetAddress();
    const city = faker.location.city();
    const zipCode = faker.location.zipCode();
    const password = faker.internet.password();
    const cardNumber = faker.finance.creditCardNumber();
    const cardName = fullName;
    const expirationDate = '12/25';
    const cvc = '123';
    let productPrice: string | null;
    await test.step('Se rendre sur la page accueil', async () => {
        await HomePage.goto();
        await expect(HomePage.page).toHaveURL(process.env.URL!);
    });

    await test.step('Vérifier la présence de l\'icone du profil', async () => {
        await expect(HeaderComponent.profileLink).toBeVisible();
    });

    await test.step('se rendre sur la page authentification ', async () => {
        await HeaderComponent.profile();
        await expect(AuthentificationPage.page).toHaveURL(/auth/);
    });
    await test.step('cliquer sur le bouton inscription', async () => {
        await AuthentificationPage.openSignupTab();
        await expect(AuthentificationPage.signupNameInput).toBeVisible();
        await expect(AuthentificationPage.signupEmailInput).toBeVisible();
        await expect(AuthentificationPage.signupPasswordInput).toBeVisible();
        await expect(AuthentificationPage.ConfirmPasswordInput).toBeVisible();
        await expect(AuthentificationPage.signupButton).toBeVisible();
    });

    await test.step('Remplir le formulaire dinscription', async () => {
        await AuthentificationPage.signupNameInput.fill(fullName);
        await expect(AuthentificationPage.signupNameInput).toHaveValue(fullName);
        await AuthentificationPage.signupEmailInput.fill(email);
        await expect(AuthentificationPage.signupEmailInput).toHaveValue(email);
        await AuthentificationPage.signupPasswordInput.fill(password);
        await expect(AuthentificationPage.signupPasswordInput).toHaveValue(password);
        await AuthentificationPage.ConfirmPasswordInput.fill(password);
        await expect(AuthentificationPage.ConfirmPasswordInput).toHaveValue(password);
        await AuthentificationPage.signupButton.click();
        await expect(AuthentificationPage.notification).toContainText('Inscription réussie !Vérifiez votre email pour confirmer votre compte.');
    });

    await test.step('se rendre sur la page produits', async () => {
        await HeaderComponent.goToProducts();
        await expect(CatalogPage.page).toHaveURL(/products/);
    });

    await test.step('choisir un produit', async () => {
        await CatalogPage.chooseProducts();
        await expect(CatalogPage.page).toHaveURL(/product\/4/);
    });

        
    await test.step('Ajouter le produit au panier', async () => {
        await ProductDetailPage.chooseProduct();
        await expect(ProductDetailPage.CartCount).toBeVisible();
        await expect(ProductDetailPage.productTitle).toBeVisible();
        await expect(ProductDetailPage.priceProduct).toBeVisible();
        productPrice = await ProductDetailPage.priceProduct.textContent();
    });

    await test.step('Vérifier le contenu du panier', async () => {
        await HeaderComponent.goToCart();
        await expect(CartPage.page).toHaveURL(/cart/);
        await expect(CartPage.productName).toBeVisible();
        await expect(CartPage.priceInCart).toContainText(productPrice!);
    });

    await test.step('Aller sur la page paiement au paiement', async () => {
        await CartPage.proceedToCheckout();
        await expect(CheckoutPage.page).toHaveURL(/checkout/);
    });

    await test.step('Remplir les informations de livraison', async () => {
        // Attendre le pré-remplissage de l'e-mail : signale que les données du compte sont chargées (sinon la livraison ne passe pas au paiement)
        await expect(CheckoutPage.ShippingMailInput).toHaveValue(email);
        await CheckoutPage.fillFirstName(firstName);
        await CheckoutPage.fillLastName(lastName);
        await CheckoutPage.fillPhone(phone);
        await CheckoutPage.fillAddress(address);
        await CheckoutPage.fillCity(city);
        await CheckoutPage.fillPostaleCode(zipCode);
        await CheckoutPage.placeOrder();
        });

        await test.step('Remplir les informations de paiement', async () => {
            await CheckoutPage.fillPaymentCardNumber(cardNumber);
            await expect(CheckoutPage.PaymentCardNumberInput).toHaveValue(cardNumber);
            await CheckoutPage.fillPaymentCardName(cardName);
            await expect(CheckoutPage.PaymentCardNameInput).toHaveValue(cardName);
            await CheckoutPage.fillPaymentExpirationDate(expirationDate);
            await expect(CheckoutPage.PaymentExpirationDateInput).toHaveValue(expirationDate);
            await CheckoutPage.fillPaymentCvc(cvc);
            await expect(CheckoutPage.PaymentCvvInput).toHaveValue(cvc);
            });
        await test.step('Soumettre le paiement et vérifier la confirmation de commande', async () => {
            await CheckoutPage.submitPayment();
            await expect(CheckoutPage.OrderConfirmationCard).toBeVisible();
            await expect(CheckoutPage.OrderNumber).toBeVisible();
        });
    });