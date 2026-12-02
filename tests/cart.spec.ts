import { test, expect } from '../fixtures/fixtures';

const unitPrice = '179.99 €';
const twoProductsPrice = '359.98 €';

test.describe('Panier @P1', () => {

    test.beforeEach(async ({ CatalogPage, ProductDetailPage, HeaderComponent, CartPage }) => {
        // On passe par l'icône panier du header : un goto('/cart') recharge la page et vide le panier
        await CatalogPage.goto();
        await CatalogPage.chooseProducts();
        await ProductDetailPage.chooseProduct();
        await expect(ProductDetailPage.CartCount).toHaveText('1');
        await HeaderComponent.goToCart();
        await expect(CartPage.page).toHaveURL(/cart/);
        await expect(CartPage.cartTitle).toBeVisible();

    });

    test ('Affichage d\'une ligne du panier : nom, prix unitaire, quantité et sous-total', async ({ CartPage }) => {

        await test.step('Vérifie que la ligne du produit affiche toutes ses informations', async () => {
            await expect(CartPage.productName).toBeVisible();
            await expect(CartPage.priceInCart).toContainText(unitPrice);
            await expect(CartPage.quantity).toHaveText('1');
            await expect(CartPage.lineSubtotal).toHaveText(unitPrice);

        });
    });

    test ('Le bouton + augmente la quantité et recalcule les montants', async ({ CartPage }) => {

        await test.step('Cliquer sur le bouton +', async () => {
            await CartPage.increaseQuantity();

        });

        await test.step('Vérifie que la quantité passe à 2 et que les montants sont recalculés', async () => {
            await expect(CartPage.quantity).toHaveText('2');
            await expect(CartPage.lineSubtotal).toHaveText(twoProductsPrice);
            await expect(CartPage.subtotalLabel).toHaveText('Sous-total (2 articles)');
            await expect(CartPage.totalPrice).toHaveText(twoProductsPrice);

        });
    });

    test ('Le bouton − diminue la quantité et recalcule les montants, à 1 le produit est retiré', async ({ CartPage }) => {

        await test.step('Passer la quantité à 2 avec le bouton +', async () => {
            await CartPage.increaseQuantity();
            await expect(CartPage.quantity).toHaveText('2');

        });

        await test.step('Cliquer sur le bouton −', async () => {
            await CartPage.decreaseQuantity();

        });

        await test.step('Vérifie que la quantité repasse à 1 et que les montants sont recalculés', async () => {
            await expect(CartPage.quantity).toHaveText('1');
            await expect(CartPage.lineSubtotal).toHaveText(unitPrice);
            await expect(CartPage.subtotalLabel).toHaveText('Sous-total (1 article)');
            await expect(CartPage.totalPrice).toHaveText(unitPrice);

        });

        await test.step('Cliquer encore sur le bouton − quand la quantité est à 1', async () => {
            await CartPage.decreaseQuantity();

        });

        await test.step('Vérifie que le produit est retiré et que le panier est vide', async () => {
            await expect(CartPage.productName).not.toBeVisible();
            await expect(CartPage.emptyCartTitle).toBeVisible();

        });
    });

    test ('Suppression d\'une ligne avec l\'icône corbeille', async ({ CartPage }) => {

        await test.step('Cliquer sur l\'icône corbeille', async () => {
            await CartPage.removeProduct();

        });

        await test.step('Vérifie que le produit est supprimé du panier', async () => {
            await expect(CartPage.productName).not.toBeVisible();
            await expect(CartPage.emptyCartTitle).toBeVisible();

        });
    });

    test ('« Vider le panier » affiche l\'état panier vide', async ({ CartPage }) => {

        await test.step('Cliquer sur le bouton « Vider le panier »', async () => {
            await CartPage.clearCart();

        });

        await test.step('Vérifie que le panier vide est affiché', async () => {
            await expect(CartPage.emptyCartTitle).toBeVisible();
            await expect(CartPage.browseProductsButton).toBeVisible();

        });
    });

    test ('Le récapitulatif affiche le sous-total, la livraison et le total TTC', async ({ CartPage }) => {

        await test.step('Vérifie les informations du récapitulatif', async () => {
            await expect(CartPage.subtotalRow).toContainText('Sous-total (1 article)');
            await expect(CartPage.subtotalRow).toContainText(unitPrice);
            await expect(CartPage.deliveryPrice).toBeVisible();
            await expect(CartPage.totalPrice).toHaveText(unitPrice);
            await expect(CartPage.vatIncluded).toBeVisible();

        });
    });

    test ('« Passer au paiement » sans être connecté affiche « Connexion requise »', async ({ CartPage, CheckoutPage }) => {

        await test.step('Cliquer sur le bouton « Passer au paiement »', async () => {
            await CartPage.proceedToCheckout();

        });

        await test.step('Vérifie que l\'écran « Connexion requise » est affiché', async () => {
            await expect(CheckoutPage.page).toHaveURL(/checkout/);
            await expect(CheckoutPage.loginRequiredTitle).toBeVisible();

        });
    });

    test ('« Continuer mes achats » renvoie vers le catalogue', async ({ CartPage, CatalogPage }) => {

        await test.step('Cliquer sur le bouton « Continuer mes achats »', async () => {
            await CartPage.continueShopping();

        });

        await test.step('Vérifie la redirection vers le catalogue', async () => {
            await expect(CatalogPage.page).toHaveURL(/products/);
            await expect(CatalogPage.catalogProductItem).toBeVisible();

        });
    });

    test ('Le panier est conservé après un rechargement de la page', async ({ CartPage }) => {
        test.fail(true, 'Anomalie : le panier se vide après un rechargement de la page (F5)');

        await test.step('Recharger la page du panier', async () => {
            await CartPage.reloadPage();

        });

        await test.step('Vérifie que le produit est toujours dans le panier', async () => {
            await expect(CartPage.productName).toBeVisible();
            await expect(CartPage.quantity).toHaveText('1');

        });
    });
});
