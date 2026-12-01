import { test, expect } from '../fixtures/fixtures';
import { fakerFR as faker } from '@faker-js/faker';

const name = faker.person.fullName();
const email = faker.internet.email().toLowerCase();
const password = faker.internet.password();
const confirmPassword = password + 'X'; 

test.describe('Connexion / Inscription @P1', () => {

    test.beforeEach(async ({ AuthentificationPage }) => {
        await AuthentificationPage.goto();
        await expect(AuthentificationPage.page).toHaveURL(/auth/);

    });

    test ('Bascule entre les onglets Connexion et Inscription', async ({ AuthentificationPage }) => {

        await test.step('Vérifie que l\'onglet Connexion est actif par défaut', async () => {
            await expect(AuthentificationPage.loginTab).toHaveAttribute('aria-selected', 'true');

        });

        await test.step('Vérifie que l\'onglet Inscription peut être sélectionné', async () => {
            await AuthentificationPage.openSignupTab();
            await expect(AuthentificationPage.signupTab).toHaveAttribute('aria-selected', 'true');
            await expect(AuthentificationPage.loginTab).toHaveAttribute('aria-selected', 'false');
            await expect(AuthentificationPage.signupButton).toBeVisible();

        });

        await test.step('Vérifie que l\'onglet Connexion peut être sélectionné après avoir sélectionné Inscription', async () => {
            await AuthentificationPage.openLoginTab();
            await expect(AuthentificationPage.loginTab).toHaveAttribute('aria-selected', 'true');
            await expect(AuthentificationPage.signupTab).toHaveAttribute('aria-selected', 'false');
            await expect(AuthentificationPage.loginButton).toBeVisible();

        });
    });


test.describe('Connection', () => {

    test ('Connexion avec identifiants valides', async ({ AuthentificationPage }) => {

        await test.step('Connexion avec identifiants valides', async () => {
            await AuthentificationPage.login(process.env.LOGIN_EMAIL!, process.env.LOGIN_PASSWORD!);

        });

        await test.step('Vérifie que l\'utilisateur est bien connecté avec le retour sur la page d\'accueil', async () => {
            await expect(AuthentificationPage.notification).toContainText('Connexion réussie');
            await expect(AuthentificationPage.page).toHaveURL(process.env.URL!);

        });
    });

    test ('Connexion avec mauvais mot de passe', async ({ AuthentificationPage }) => {

        await test.step('Connexion avec mauvais mot de passe', async () => {
            await AuthentificationPage.login(process.env.LOGIN_EMAIL!, 'wrongpassword');

        });

        await test.step('Vérifie que l\'utilisateur ne peut pas se connecter', async () => {
            await expect(AuthentificationPage.notification).toContainText('Erreur de connexion');
            await expect(AuthentificationPage.page).toHaveURL(/auth/);

        });
    });

    test ('Connexion avec des champs vides', async ({ AuthentificationPage }) => {

        await test.step('Connexion avec un champ vide', async () => {
            await AuthentificationPage.login('', '');

        });

        await test.step('Vérifier les message d\'erreurs relatifs au champs vides', async () => {
            await expect(AuthentificationPage.loginPasswordErrorMessage).toBeVisible();
            await expect(AuthentificationPage.loginEmailErrorMessage).toBeVisible();
            await expect(AuthentificationPage.page).toHaveURL(/auth/);

        });
    });

    test ('Connexion avec format emmail invalide, sans le @', async ({ AuthentificationPage }) => {

        await test.step ('Connexion avec mail mauvais format', async () => {
            await AuthentificationPage.login(process.env.WRONG_LOGIN_EMAIL!, process.env.LOGIN_PASSWORD!);

        });
        
        await test.step('vérification qu\'aucun message d\'erreur du site apparait', async () => {
            await expect(AuthentificationPage.notification).not.toBeVisible();
            await expect(AuthentificationPage.page).toHaveURL(/auth/);

        });
    });

    test ('Lien « Mot de passe oublié ? »', async ({ AuthentificationPage, browserName }) => {
        test.skip(browserName !== 'chromium', 'Le site limite à une demande par minute pour un même email');
            await test.step('executer la fonction mot de passe oublié', async () => {
            await AuthentificationPage.forgotPassword();
        }); 
        
        await test.step('Remplir email et validation', async () => {
            await AuthentificationPage.emailInput(process.env.LOGIN_EMAIL!);
            await expect(AuthentificationPage.notification).toContainText('Email envoyéVérifiez votre boîte mail pour réinitialiser votre mot de passe.');
    });
});
});

test.describe('Inscription', () => {

    test.beforeEach(async ({ AuthentificationPage }) => {
            await AuthentificationPage.goto();
            await expect(AuthentificationPage.page).toHaveURL(/auth/);
            await AuthentificationPage.openSignupTab();
            await expect(AuthentificationPage.signupTab).toHaveAttribute('aria-selected', 'true');

        });


    test ('Inscription valide (nom complet email mot de passe confirmation', async ({ AuthentificationPage }) => {

        await test.step('Remplissage du formulaire d\'inscription', async () => { 
            await AuthentificationPage.fillSignupForm(name, email, password, password);
        });

        await test.step('Vérification du message success', async () => {
            await expect(AuthentificationPage.notification).toContainText('Inscription réussie !Vérifiez votre email pour confirmer votre compte.');
            await expect (AuthentificationPage.page).toHaveURL(process.env.URL!);
        });
    });

    test ('Inscription avec mot de passe différents', async ({AuthentificationPage}) => {

        await test.step('Remplissage du formulaire d\'inscription avec mot de passe différents', async () => { 
            await AuthentificationPage.fillSignupForm(name, email, password, confirmPassword);
        }); 

        await test.step('Vérification du message d\'erreur', async () => {
            await expect (AuthentificationPage.signupPasswordError).toBeVisible();
            await expect (AuthentificationPage.page).toHaveURL(/auth/);

    });
});

    test ('Inscription avec email déjà utilisé', async ({AuthentificationPage}) => {

        await test.step('Remplissage formulaire avec email déjà existant', async () => {
            await AuthentificationPage.fillSignupForm(name, process.env.LOGIN_EMAIL!, password, password);
           
            });

        await test.step('Vérification du message d\'avertissement', async () => {
            await expect(AuthentificationPage.notification).toContainText('Email déjà utiliséUn compte existe déjà avec cette adresse email. Essayez de vous connecter.');
            await expect (AuthentificationPage.page).toHaveURL(/auth/);

            });
        });

     test ('Inscription avec champs obligatoires vides', async ({AuthentificationPage}) => {

        await test.step('Remplissage du formulaire avec champ name vide', async () => {
            await AuthentificationPage.fillSignupForm('', email, password, password);

            });

        await test.step('Affichage du message d\'avertissement', async () => {
            await expect (AuthentificationPage.signupNameError).toBeVisible();
            await expect (AuthentificationPage.page).toHaveURL(/auth/);

            });
        });
    });
});
