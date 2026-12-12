import { test, expect } from '../fixtures/fixtures';

test.describe('Header @P2', () => {

    test.beforeEach(async ({ CatalogPage }) => {
        // On part du catalogue pour que les liens vers l'accueil changent bien de page
        await CatalogPage.goto();
        await expect(CatalogPage.page).toHaveURL(/products/);

    });

    test ('Le logo renvoie à l\'accueil', async ({ HeaderComponent }) => {

        await test.step('Cliquer sur le logo TechHub', async () => {
            await HeaderComponent.goToHome();

        });

        await test.step('Vérifie le retour sur la page d\'accueil', async () => {
            await expect(HeaderComponent.page).toHaveURL(process.env.URL!);

        });
    });

    test ('Les liens Accueil, Produits, À propos et Contact mènent aux bonnes pages', async ({ HeaderComponent }) => {

        await test.step('Cliquer sur « Accueil »', async () => {
            await HeaderComponent.goToNavLinkHome();

        });

        await test.step('Vérifie qu\'on est sur la page d\'accueil', async () => {
            await expect(HeaderComponent.page).toHaveURL(process.env.URL!);

        });

        await test.step('Cliquer sur « Produits »', async () => {
            await HeaderComponent.goToProducts();

        });

        await test.step('Vérifie qu\'on est sur le catalogue', async () => {
            await expect(HeaderComponent.page).toHaveURL(/products/);

        });

        await test.step('Cliquer sur « À propos »', async () => {
            await HeaderComponent.goToNavLinkAbout();

        });

        await test.step('Vérifie qu\'on est sur la page À propos', async () => {
            await expect(HeaderComponent.page).toHaveURL(/about/);

        });

        await test.step('Cliquer sur « Contact »', async () => {
            await HeaderComponent.goToNavLinkContact();

        });

        await test.step('Vérifie qu\'on est sur la page Contact', async () => {
            await expect(HeaderComponent.page).toHaveURL(/contact/);

        });
    });

    test ('L\'icône compte mène à la page de connexion', async ({ HeaderComponent, AuthenticationPage }) => {

        await test.step('Cliquer sur l\'icône compte', async () => {
            await HeaderComponent.profile();

        });

        await test.step('Vérifie qu\'on est sur la page de connexion', async () => {
            await expect(AuthenticationPage.page).toHaveURL(/auth/);
            await expect(AuthenticationPage.loginButton).toBeVisible();

        });
    });

    test ('L\'icône panier affiche un compteur mis à jour après un ajout', async ({ HeaderComponent, CatalogPage, CartPage }) => {

        await test.step('Ajouter deux fois le Clavier Mécanique RGB depuis le catalogue', async () => {
            await CatalogPage.quickAddProduct4();
            await CatalogPage.quickAddProduct4();

        });

        await test.step('Vérifie que le compteur du panier passe à 2', async () => {
            await expect(HeaderComponent.cartCount).toHaveText('2');

        });

        await test.step('Cliquer sur l\'icône panier', async () => {
            await HeaderComponent.goToCart();

        });

        await test.step('Vérifie qu\'on arrive sur le panier', async () => {
            await expect(CartPage.page).toHaveURL(/cart/);
            await expect(CartPage.cartTitle).toBeVisible();

        });
    });

    test ('L\'icône de recherche fonctionne', async ({ HeaderComponent }) => {
        test.fail(true, 'Anomalie : le bouton de recherche du header ne fait rien');

        await test.step('Cliquer sur l\'icône de recherche', async () => {
            await HeaderComponent.search();

        });

        await test.step('Vérifie qu\'un champ de recherche s\'affiche', async () => {
            await expect(HeaderComponent.searchInput).toBeVisible();

        });
    });

    test.describe('Affichage mobile', () => {
        test.use({ viewport: { width: 390, height: 844 } });

        test ('Le menu burger fonctionne en affichage mobile', async ({ HeaderComponent }) => {

            await test.step('Vérifie que le bouton burger est affiché à la place des liens', async () => {
                await expect(HeaderComponent.mobileMenuButton).toBeVisible();
                await expect(HeaderComponent.productLink).not.toBeVisible();

            });

            await test.step('Ouvrir le menu burger', async () => {
                await HeaderComponent.openMobileMenu();

            });

            await test.step('Vérifie que les liens du menu sont affichés', async () => {
                await expect(HeaderComponent.mobileProductsLink).toBeVisible();
                await expect(HeaderComponent.mobileLoginLink).toBeVisible();

            });

            await test.step('Cliquer sur « Connexion » dans le menu', async () => {
                await HeaderComponent.goToMobileLogin();

            });

            await test.step('Vérifie qu\'on est sur la page de connexion', async () => {
                await expect(HeaderComponent.page).toHaveURL(/auth/);

            });
        });
    });
});
