import { Page, Locator } from '@playwright/test';

export class CatalogPage {
  // 1. Propriétés : la page + les locators
  readonly page: Page;
  readonly catalogProductItem: Locator;
  readonly catalogTitle: Locator;
  readonly productCount: Locator;
  readonly productCards: Locator;
  readonly sortSelect: Locator;
  readonly filtersButton: Locator;
  readonly allCategoriesButton: Locator;
  readonly accessoriesButton: Locator;
  readonly smartHomeButton: Locator;
  readonly gamingButton: Locator;
  readonly officeButton: Locator;
  readonly allPricesButton: Locator;
  readonly under100Button: Locator;
  readonly between100And200Button: Locator;
  readonly over200Button: Locator;
  readonly gridViewButton: Locator;
  readonly listViewButton: Locator;
  readonly productsGrid: Locator;
  readonly quickAddProduct4Button: Locator;
  readonly quickAddProduct12Button: Locator;
  readonly outOfStockBadge: Locator;


  // 2. Constructeur : on définit les locators
  constructor(page: Page) {
    this.page = page;
    this.catalogProductItem = page.getByTestId('product-container-4');
    this.catalogTitle = page.getByRole('heading', { name: 'Notre Catalogue' });
    this.productCount = page.locator('main p.text-sm.text-muted-foreground');
    this.productCards = page.locator('[data-testid^="product-container-"]');
    this.sortSelect = page.getByRole('combobox');
    this.filtersButton = page.getByRole('button', { name: 'Filtres' });
    this.allCategoriesButton = page.getByRole('button', { name: 'Toutes', exact: true });
    this.accessoriesButton = page.getByRole('button', { name: 'Accessoires', exact: true });
    this.smartHomeButton = page.getByRole('button', { name: 'Maison Connectée', exact: true });
    this.gamingButton = page.getByRole('button', { name: 'Gaming', exact: true });
    this.officeButton = page.getByRole('button', { name: 'Bureau', exact: true });
    this.allPricesButton = page.getByRole('button', { name: 'Tous les prix', exact: true });
    this.under100Button = page.getByRole('button', { name: 'Moins de 100€', exact: true });
    this.between100And200Button = page.getByRole('button', { name: '100€ - 200€', exact: true });
    this.over200Button = page.getByRole('button', { name: 'Plus de 200€', exact: true });
    this.gridViewButton = page.locator('svg.lucide-grid3x3');
    this.listViewButton = page.locator('svg.lucide-list');
    this.productsGrid = page.locator('main div.grid.gap-6');
    this.quickAddProduct4Button = page.getByTestId('add-to-cart-4');
    this.quickAddProduct12Button = page.getByTestId('add-to-cart-12');
    this.outOfStockBadge = page.getByTestId('product-container-12').getByText('Rupture de stock');
  }

  // 3. Méthodes : les actions
  async goto() {
    await this.page.goto('/products');
  }
  async chooseProducts() {
    await this.catalogProductItem.click();
  }
  async openFilters() {
    await this.filtersButton.click();
  }

  async sortByNewest() {
    await this.sortSelect.selectOption('Nouveautés');
  }
  async sortByPopularity() {
    await this.sortSelect.selectOption('Popularité');
  }
  async sortByPriceAsc() {
    await this.sortSelect.selectOption('Prix croissant');
  }
  async sortByPriceDesc() {
    await this.sortSelect.selectOption('Prix décroissant');
  }

  async filterAllCategories() {
    await this.allCategoriesButton.click();
  }
  async filterAccessories() {
    await this.accessoriesButton.click();
  }
  async filterSmartHome() {
    await this.smartHomeButton.click();
  }
  async filterGaming() {
    await this.gamingButton.click();
  }
  async filterOffice() {
    await this.officeButton.click();
  }

  async filterAllPrices() {
    await this.allPricesButton.click();
  }
  async filterUnder100() {
    await this.under100Button.click();
  }
  async filterBetween100And200() {
    await this.between100And200Button.click();
  }
  async filterOver200() {
    await this.over200Button.click();
  }

  async showGridView() {
    await this.gridViewButton.click();
  }
  async showListView() {
    await this.listViewButton.click();
  }

  async quickAddProduct4() {
    await this.quickAddProduct4Button.click();
  }

  }
