import { Page, Locator } from '@playwright/test';

export class ProductDetailPage {
  // 1. Propriétés : la page + les locators
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly CartCount: Locator;
  readonly productTitle: Locator;
  readonly priceProduct: Locator;
  readonly productCategory: Locator;
  readonly productRating: Locator;
  readonly oldPrice: Locator;
  readonly productDescription: Locator;
  readonly featuresTitle: Locator;
  readonly featuresList: Locator;
  readonly inStock: Locator;
  readonly outOfStock: Locator;
  readonly backToCatalogLink: Locator;
  readonly wishlistButton: Locator;
  readonly shareButton: Locator;
  readonly notification: Locator;
  readonly similarProduct8: Locator;
  readonly similarProduct12: Locator;
  readonly productNotFoundTitle: Locator;


  // 2. Constructeur : on définit les locators
  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Ajouter au panier' });
    this.CartCount = page.getByTestId('cart-count');
    this.productTitle = page.getByRole('heading', { name: 'Clavier Mécanique RGB' });
    this.priceProduct = page.locator('span.text-4xl.font-bold');
    this.productCategory = page.locator('p.text-primary.uppercase');
    this.productRating = page.getByText('avis)');
    this.oldPrice = page.locator('span.line-through');
    this.productDescription = page.getByText('Clavier gaming mécanique');
    this.featuresTitle = page.getByRole('heading', { name: 'Caractéristiques' });
    this.featuresList = page.locator('main').getByRole('listitem');
    this.inStock = page.getByText('En stock - Expédition sous 24h');
    this.outOfStock = page.getByText('Rupture de stock');
    this.backToCatalogLink = page.getByTestId('product-detail-back-link');
    this.wishlistButton = page.getByTestId('product-detail-wishlist-button');
    this.shareButton = page.getByTestId('product-detail-share-button');
    this.notification = page.getByRole('region', { name: 'Notifications (F8)' });
    this.similarProduct8 = page.getByTestId('product-container-8');
    this.similarProduct12 = page.getByTestId('product-container-12');
    this.productNotFoundTitle = page.getByRole('heading', { name: 'Produit non trouvé' });
  }

  // 3. Méthodes : les actions
  async goto(productId: string) {
    await this.page.goto('/product/' + productId);
  }
  async chooseProduct() {
    await this.addToCartButton.click();

  }
  async backToCatalog() {
    await this.backToCatalogLink.click();
  }
  async addToWishlist() {
    await this.wishlistButton.click();
  }
  async share() {
    await this.shareButton.click();
  }

}
