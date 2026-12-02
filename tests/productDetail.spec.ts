import { test, expect } from '../fixtures/fixtures';

test.describe('Fiche produit @P1', () => {

test.describe('Produit en stock (Clavier Mécanique RGB)', () => {

    test.beforeEach(async ({ ProductDetailPage }) => {
        await ProductDetailPage.goto('4');
        await expect(ProductDetailPage.page).toHaveURL(/product\/4/);
        await expect(ProductDetailPage.productTitle).toBeVisible();

    });

    test ('Affichage des infos du produit', async ({ ProductDetailPage }) => {

        await test.step('Vérifie le nom, la catégorie, la note et les prix', async () => {
            await expect(ProductDetailPage.productTitle).toBeVisible();
            await expect(ProductDetailPage.productCategory).toHaveText('Gaming');
            await expect(ProductDetailPage.productRating).toContainText('4.9');
            await expect(ProductDetailPage.priceProduct).toHaveText('179.99 €');
            await expect(ProductDetailPage.oldPrice).toHaveText('219.99 €');

        });

        await test.step('Vérifie la description, les caractéristiques et le stock', async () => {
            await expect(ProductDetailPage.productDescription).toBeVisible();
            await expect(ProductDetailPage.featuresTitle).toBeVisible();
            await expect(ProductDetailPage.featuresList).toHaveCount(5);
            await expect(ProductDetailPage.inStock).toBeVisible();

        });
    });

    test ('« Ajouter au panier » met à jour le compteur du header', async ({ ProductDetailPage }) => {

        await test.step('Vérifie que le compteur du panier n\'est pas affiché avant l\'ajout', async () => {
            await expect(ProductDetailPage.CartCount).not.toBeVisible();

        });

        await test.step('Cliquer sur « Ajouter au panier »', async () => {
            await ProductDetailPage.chooseProduct();

        });

        await test.step('Vérifie que le compteur du panier passe à 1', async () => {
            await expect(ProductDetailPage.CartCount).toHaveText('1');

        });
    });

    test ('« Retour au catalogue » renvoie vers le catalogue', async ({ ProductDetailPage, CatalogPage }) => {

        await test.step('Cliquer sur « Retour au catalogue »', async () => {
            await ProductDetailPage.backToCatalog();

        });

        await test.step('Vérifie la redirection vers le catalogue', async () => {
            await expect(CatalogPage.page).toHaveURL(/products/);
            await expect(CatalogPage.catalogProductItem).toBeVisible();

        });
    });

    test ('Les produits similaires sont de la même catégorie', async ({ ProductDetailPage }) => {

        await test.step('Vérifie que le produit est dans la catégorie Gaming', async () => {
            await expect(ProductDetailPage.productCategory).toHaveText('Gaming');

        });

        await test.step('Vérifie que les produits similaires sont aussi dans la catégorie Gaming', async () => {
            await expect(ProductDetailPage.similarProduct8).toContainText('Gaming');
            await expect(ProductDetailPage.similarProduct12).toContainText('Gaming');

        });
    });

    test ('Bouton favori', async ({ ProductDetailPage }) => {
        test.fail(true, 'Anomalie : le bouton favori ne fait rien quand on clique dessus');

        await test.step('Cliquer sur le bouton favori', async () => {
            await ProductDetailPage.addToWishlist();

        });

        await test.step('Vérifie qu\'un message de confirmation s\'affiche', async () => {
            await expect(ProductDetailPage.notification).toBeVisible();

        });
    });

    test ('Bouton partage', async ({ ProductDetailPage }) => {
        test.fail(true, 'Anomalie : le bouton partage ne fait rien quand on clique dessus');

        await test.step('Cliquer sur le bouton partage', async () => {
            await ProductDetailPage.share();

        });

        await test.step('Vérifie qu\'un message de confirmation s\'affiche', async () => {
            await expect(ProductDetailPage.notification).toBeVisible();

        });
    });
});

test.describe('Produit en rupture de stock (Casque VR Gaming)', () => {

    test.beforeEach(async ({ ProductDetailPage }) => {
        await ProductDetailPage.goto('12');
        await expect(ProductDetailPage.page).toHaveURL(/product\/12/);

    });

    test ('Fiche d\'un produit en rupture de stock', async ({ ProductDetailPage }) => {

        await test.step('Vérifie que le produit est affiché en rupture de stock', async () => {
            await expect(ProductDetailPage.outOfStock).toBeVisible();
            await expect(ProductDetailPage.inStock).not.toBeVisible();

        });

        await test.step('Vérifie que le bouton « Ajouter au panier » est désactivé', async () => {
            await expect(ProductDetailPage.addToCartButton).toBeDisabled();

        });
    });
});

test.describe('Produit inexistant', () => {

    test ('Comportement avec un ID inexistant (/product/999)', async ({ ProductDetailPage }) => {

        await test.step('Aller sur la fiche du produit 999', async () => {
            await ProductDetailPage.goto('999');

        });

        await test.step('Vérifie que la page « Produit non trouvé » est affichée', async () => {
            await expect(ProductDetailPage.productNotFoundTitle).toBeVisible();
            await expect(ProductDetailPage.addToCartButton).not.toBeVisible();

        });
    });
});
});
