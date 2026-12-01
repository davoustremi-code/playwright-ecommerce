import { test, expect } from '../fixtures/fixtures';
import {fakerFR as faker} from '@faker-js/faker';


test('Parcours achat : depuis inscription jusqua validation commande', { tag: '@smoke' },async ({ HomePage, AuthenticationPage, CatalogPage, ProductDetailPage, CartPage, HeaderComponent, CheckoutPage }) => {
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
        await expect(AuthenticationPage.page).toHaveURL(/auth/);
    });
    await test.step('cliquer sur le bouton inscription', async () => {
        await AuthenticationPage.openSignupTab();
        await expect(AuthenticationPage.signupNameInput).toBeVisible();
        await expect(AuthenticationPage.signupEmailInput).toBeVisible();
        await expect(AuthenticationPage.signupPasswordInput).toBeVisible();
        await expect(AuthenticationPage.ConfirmPasswordInput).toBeVisible();
        await expect(AuthenticationPage.signupButton).toBeVisible();
    });

    await test.step('Remplir le formulaire dinscription', async () => {
        await AuthenticationPage.signupNameInput.fill(fullName);
        await expect(AuthenticationPage.signupNameInput).toHaveValue(fullName);
        await AuthenticationPage.signupEmailInput.fill(email);
        await expect(AuthenticationPage.signupEmailInput).toHaveValue(email);
        await AuthenticationPage.signupPasswordInput.fill(password);
        await expect(AuthenticationPage.signupPasswordInput).toHaveValue(password);
        await AuthenticationPage.ConfirmPasswordInput.fill(password);
        await expect(AuthenticationPage.ConfirmPasswordInput).toHaveValue(password);
        await AuthenticationPage.signupButton.click();
        await expect(AuthenticationPage.notification).toContainText('Inscription réussie !Vérifiez votre email pour confirmer votre compte.');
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
        await CheckoutPage.fillShippingForm(firstName, lastName, phone, address, city, zipCode);
        });

        await test.step('Remplir les informations de paiement', async () => {
            await CheckoutPage.fillPaymentForm(cardNumber, cardName, expirationDate, cvc);
            });
        await test.step('Vérifier la confirmation de commande', async () => {
            await expect(CheckoutPage.OrderConfirmationCard).toBeVisible();
            await expect(CheckoutPage.OrderNumber).toBeVisible();
        });
    });