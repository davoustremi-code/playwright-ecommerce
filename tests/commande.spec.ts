import { test, expect } from '../fixtures/fixtures';
import { fakerFR as faker } from '@faker-js/faker';

const firstName = faker.person.firstName();
const lastName = faker.person.lastName();
const phone = faker.phone.number();
const address = faker.location.streetAddress();
const city = faker.location.city();
const zipCode = faker.location.zipCode();
const cardNumber = faker.finance.creditCardNumber();
const cardName = `${firstName} ${lastName}`;
const expirationDate = '12/30';
const cvc = '123';

test.describe('Commande @P1', () => {

test.describe('Utilisateur non connecté', () => {

    test.beforeEach(async ({ CheckoutPage }) => {
        await CheckoutPage.goto();
        await expect(CheckoutPage.page).toHaveURL(/checkout/);

    });

    test ('Affichage de l\'écran « Connexion requise »', async ({ CheckoutPage }) => {

        await test.step('Vérifie que le titre « Connexion requise » est affiché', async () => {
            await expect(CheckoutPage.loginRequiredTitle).toBeVisible();

        });

        await test.step('Vérifie que les boutons « Se connecter » et « Retour au panier » sont affichés', async () => {
            await expect(CheckoutPage.checkoutLoginButton).toBeVisible();
            await expect(CheckoutPage.checkoutBackToCartButton).toBeVisible();

        });
    });

    test ('Le bouton « Se connecter » mène à la page de connexion', async ({ CheckoutPage, AuthentificationPage }) => {

        await test.step('Cliquer sur le bouton « Se connecter »', async () => {
            await CheckoutPage.goToLogin();

        });

        await test.step('Vérifie la redirection vers la page de connexion', async () => {
            await expect(AuthentificationPage.page).toHaveURL(/auth/);
            await expect(AuthentificationPage.loginButton).toBeVisible();

        });
    });

    test ('Le bouton « Retour au panier » mène au panier', async ({ CheckoutPage, CartPage }) => {

        await test.step('Cliquer sur le bouton « Retour au panier »', async () => {
            await CheckoutPage.backToCart();

        });

        await test.step('Vérifie la redirection vers le panier', async () => {
            await expect(CartPage.page).toHaveURL(/cart/);

        });
    });
});

test.describe('Utilisateur connecté', () => {

    test.beforeEach(async ({ AuthentificationPage }) => {
        await AuthentificationPage.goto();
        await AuthentificationPage.login(process.env.LOGIN_EMAIL!, process.env.LOGIN_PASSWORD!);
        await expect(AuthentificationPage.notification).toContainText('Connexion réussie');
        await expect(AuthentificationPage.page).toHaveURL(process.env.URL!);

    });

    test ('Parcours d\'achat complet jusqu\'à la confirmation', async ({ HeaderComponent, CatalogPage, ProductDetailPage, CartPage, CheckoutPage }) => {
        let productPrice: string | null;

        await test.step('Choisir un produit dans le catalogue', async () => {
            await HeaderComponent.goToProducts();
            await expect(CatalogPage.page).toHaveURL(/products/);
            await CatalogPage.chooseProducts();
            await expect(CatalogPage.page).toHaveURL(/product\/4/);

        });

        await test.step('Ajouter le produit au panier', async () => {
            await ProductDetailPage.chooseProduct();
            await expect(ProductDetailPage.CartCount).toBeVisible();
            productPrice = await ProductDetailPage.priceProduct.textContent();

        });

        await test.step('Vérifier le contenu du panier', async () => {
            await HeaderComponent.goToCart();
            await expect(CartPage.page).toHaveURL(/cart/);
            await expect(CartPage.productName).toBeVisible();
            await expect(CartPage.priceInCart).toContainText(productPrice!);

        });

        await test.step('Aller sur la page de paiement', async () => {
            await CartPage.proceedToCheckout();
            await expect(CheckoutPage.page).toHaveURL(/checkout/);
            await expect(CheckoutPage.loginRequiredTitle).not.toBeVisible();

        });

        await test.step('Remplir les informations de livraison', async () => {
            // Attendre le pré-remplissage de l'e-mail : signale que les données du compte sont chargées (sinon la livraison ne passe pas au paiement)
            await expect(CheckoutPage.ShippingMailInput).toHaveValue(process.env.LOGIN_EMAIL!);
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
});
});
