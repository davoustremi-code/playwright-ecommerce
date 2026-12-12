import { test, expect } from '../fixtures/fixtures';

test.describe('Catalogue @P2', () => {

    test.beforeEach(async ({ CatalogPage }) => {
        await CatalogPage.goto();
        await expect(CatalogPage.page).toHaveURL(/products/);
        await expect(CatalogPage.catalogTitle).toBeVisible();

    });

    test ('Les 12 produits s\'affichent avec un compteur cohérent', async ({ CatalogPage }) => {

        await test.step('Vérifie que les 12 produits sont affichés et que le compteur indique 12', async () => {
            await expect(CatalogPage.productCards).toHaveCount(12);
            await expect(CatalogPage.productCount).toHaveText('12 produits');

        });
    });

    test ('Le clic sur une carte ouvre la fiche produit', async ({ CatalogPage, ProductDetailPage }) => {

        await test.step('Cliquer sur la carte du Clavier Mécanique RGB', async () => {
            await CatalogPage.chooseProducts();

        });

        await test.step('Vérifie que la fiche du produit est ouverte', async () => {
            await expect(ProductDetailPage.page).toHaveURL(/product\/4/);
            await expect(ProductDetailPage.productTitle).toBeVisible();

        });
    });

    test ('Ajout rapide au panier depuis une carte produit', async ({ CatalogPage, HeaderComponent }) => {

        await test.step('Vérifie que le compteur du panier n\'est pas affiché avant l\'ajout', async () => {
            await expect(HeaderComponent.cartCount).not.toBeVisible();

        });

        await test.step('Cliquer sur le bouton panier de la carte du Clavier Mécanique RGB', async () => {
            await CatalogPage.quickAddProduct4();

        });

        await test.step('Vérifie que le compteur passe à 1 et qu\'on reste sur le catalogue', async () => {
            await expect(HeaderComponent.cartCount).toHaveText('1');
            await expect(CatalogPage.page).toHaveURL(/products/);

        });
    });

    test ('Produit en rupture de stock (Casque VR Gaming) : badge affiché, ajout impossible', async ({ CatalogPage }) => {

        await test.step('Vérifie que le badge « Rupture de stock » est affiché sur la carte', async () => {
            await expect(CatalogPage.outOfStockBadge).toBeVisible();

        });

        await test.step('Vérifie que le bouton d\'ajout rapide est désactivé', async () => {
            await expect(CatalogPage.quickAddProduct12Button).toBeDisabled();

        });
    });

test.describe('Tris', () => {

    test ('Tri « Nouveautés »', async ({ CatalogPage }) => {

        await test.step('Changer de tri puis revenir sur « Nouveautés »', async () => {
            await CatalogPage.sortByPriceDesc();
            await CatalogPage.sortByNewest();

        });

        await test.step('Vérifie que les nouveautés sont en premier', async () => {
            await expect(CatalogPage.productCards.first()).toContainText('Écouteurs Sans Fil Pro');
            await expect(CatalogPage.productCards.first()).toContainText('Nouveau');
            await expect(CatalogPage.productCards.last()).toContainText('Caméra Sécurité Outdoor');
            await expect(CatalogPage.productCards.last()).not.toContainText('Nouveau');

        });
    });

    test ('Tri « Popularité »', async ({ CatalogPage }) => {

        await test.step('Choisir le tri « Popularité »', async () => {
            await CatalogPage.sortByPopularity();

        });

        await test.step('Vérifie que le produit avec le plus d\'avis est en premier et celui avec le moins d\'avis en dernier', async () => {
            await expect(CatalogPage.productCards.first()).toContainText('Clavier Mécanique RGB');
            await expect(CatalogPage.productCards.first()).toContainText('(2103)');
            await expect(CatalogPage.productCards.last()).toContainText('Casque VR Gaming');
            await expect(CatalogPage.productCards.last()).toContainText('(234)');

        });
    });

    test ('Tri « Prix croissant »', async ({ CatalogPage }) => {

        await test.step('Choisir le tri « Prix croissant »', async () => {
            await CatalogPage.sortByPriceAsc();

        });

        await test.step('Vérifie que le produit le moins cher est en premier et le plus cher en dernier', async () => {
            await expect(CatalogPage.productCards.first()).toContainText('Station de Charge Qi');
            await expect(CatalogPage.productCards.first()).toContainText('79.99 €');
            await expect(CatalogPage.productCards.last()).toContainText('Casque VR Gaming');
            await expect(CatalogPage.productCards.last()).toContainText('449.99 €');

        });
    });

    test ('Tri « Prix décroissant »', async ({ CatalogPage }) => {

        await test.step('Choisir le tri « Prix décroissant »', async () => {
            await CatalogPage.sortByPriceDesc();

        });

        await test.step('Vérifie que le produit le plus cher est en premier et le moins cher en dernier', async () => {
            await expect(CatalogPage.productCards.first()).toContainText('Casque VR Gaming');
            await expect(CatalogPage.productCards.first()).toContainText('449.99 €');
            await expect(CatalogPage.productCards.last()).toContainText('Station de Charge Qi');
            await expect(CatalogPage.productCards.last()).toContainText('79.99 €');

        });
    });
});

test.describe('Filtres', () => {

    test.beforeEach(async ({ CatalogPage }) => {
        await CatalogPage.openFilters();
        await expect(CatalogPage.allCategoriesButton).toBeVisible();

    });

    test ('Filtre par catégorie avec mise à jour du compteur', async ({ CatalogPage }) => {

        await test.step('Filtrer sur « Accessoires »', async () => {
            await CatalogPage.filterAccessories();

        });

        await test.step('Vérifie que 4 produits Accessoires sont affichés', async () => {
            await expect(CatalogPage.page).toHaveURL(/category=accessories/);
            await expect(CatalogPage.productCount).toHaveText('4 produits');
            await expect(CatalogPage.productCards).toHaveCount(4);

        });

        await test.step('Filtrer sur « Maison Connectée »', async () => {
            await CatalogPage.filterSmartHome();

        });

        await test.step('Vérifie que 3 produits Maison Connectée sont affichés', async () => {
            await expect(CatalogPage.page).toHaveURL(/category=smart-home/);
            await expect(CatalogPage.productCount).toHaveText('3 produits');
            await expect(CatalogPage.productCards).toHaveCount(3);

        });

        await test.step('Filtrer sur « Gaming »', async () => {
            await CatalogPage.filterGaming();

        });

        await test.step('Vérifie que 3 produits Gaming sont affichés', async () => {
            await expect(CatalogPage.page).toHaveURL(/category=gaming/);
            await expect(CatalogPage.productCount).toHaveText('3 produits');
            await expect(CatalogPage.productCards).toHaveCount(3);

        });

        await test.step('Filtrer sur « Bureau »', async () => {
            await CatalogPage.filterOffice();

        });

        await test.step('Vérifie que 2 produits Bureau sont affichés', async () => {
            await expect(CatalogPage.page).toHaveURL(/category=office/);
            await expect(CatalogPage.productCount).toHaveText('2 produits');
            await expect(CatalogPage.productCards).toHaveCount(2);

        });

        await test.step('Revenir sur « Toutes »', async () => {
            await CatalogPage.filterAllCategories();

        });

        await test.step('Vérifie que les 12 produits sont de nouveau affichés', async () => {
            await expect(CatalogPage.productCount).toHaveText('12 produits');
            await expect(CatalogPage.productCards).toHaveCount(12);

        });
    });

    test ('Filtre par prix avec mise à jour du compteur', async ({ CatalogPage }) => {

        await test.step('Filtrer sur « Moins de 100€ »', async () => {
            await CatalogPage.filterUnder100();

        });

        await test.step('Vérifie que 2 produits à moins de 100 € sont affichés', async () => {
            await expect(CatalogPage.productCount).toHaveText('2 produits');
            await expect(CatalogPage.productCards).toHaveCount(2);

        });

        await test.step('Filtrer sur « 100€ - 200€ »', async () => {
            await CatalogPage.filterBetween100And200();

        });

        await test.step('Vérifie que 8 produits entre 100 € et 200 € sont affichés', async () => {
            await expect(CatalogPage.productCount).toHaveText('8 produits');
            await expect(CatalogPage.productCards).toHaveCount(8);

        });

        await test.step('Filtrer sur « Plus de 200€ »', async () => {
            await CatalogPage.filterOver200();

        });

        await test.step('Vérifie que 2 produits à plus de 200 € sont affichés', async () => {
            await expect(CatalogPage.productCount).toHaveText('2 produits');
            await expect(CatalogPage.productCards).toHaveCount(2);

        });

        await test.step('Revenir sur « Tous les prix »', async () => {
            await CatalogPage.filterAllPrices();

        });

        await test.step('Vérifie que les 12 produits sont de nouveau affichés', async () => {
            await expect(CatalogPage.productCount).toHaveText('12 produits');
            await expect(CatalogPage.productCards).toHaveCount(12);

        });
    });

    test ('Combinaison filtre catégorie + filtre prix', async ({ CatalogPage }) => {

        await test.step('Filtrer sur « Gaming » et « 100€ - 200€ »', async () => {
            await CatalogPage.filterGaming();
            await CatalogPage.filterBetween100And200();

        });

        await test.step('Vérifie que seuls les 2 produits Gaming entre 100 € et 200 € sont affichés', async () => {
            await expect(CatalogPage.productCount).toHaveText('2 produits');
            await expect(CatalogPage.productCards).toHaveCount(2);
            await expect(CatalogPage.productCards.first()).toContainText('Souris Gaming Elite');
            await expect(CatalogPage.productCards.last()).toContainText('Clavier Mécanique RGB');

        });
    });
});

    test ('Bascule entre la vue grille et la vue liste', async ({ CatalogPage }) => {

        await test.step('Vérifie que les produits sont affichés en grille par défaut', async () => {
            await expect(CatalogPage.productsGrid).toBeVisible();

        });

        await test.step('Cliquer sur le bouton vue liste', async () => {
            await CatalogPage.showListView();

        });

        await test.step('Vérifie que les produits ne sont plus affichés en grille', async () => {
            await expect(CatalogPage.productsGrid).not.toBeVisible();
            await expect(CatalogPage.productCards).toHaveCount(12);

        });

        await test.step('Cliquer sur le bouton vue grille', async () => {
            await CatalogPage.showGridView();

        });

        await test.step('Vérifie que les produits sont de nouveau affichés en grille', async () => {
            await expect(CatalogPage.productsGrid).toBeVisible();

        });
    });
});
