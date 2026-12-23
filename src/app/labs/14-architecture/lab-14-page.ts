import { ChangeDetectionStrategy, Component } from "@angular/core";

import { LabHeader } from "@shared/ui/lab-header/lab-header";

import { LegacyCatalogPage } from "./legacy-catalog-page";
import { ProductCatalogPage } from "./refactor/product-catalog-page";

@Component({
  imports: [LabHeader, LegacyCatalogPage, ProductCatalogPage],
  template: ` <div class="container page">
    <app-lab-header labId="14" />

    <section class="grid grid--two">
      <article class="card stack">
        <h2>Antes: componente acoplado</h2>
        <app-legacy-catalog />
      </article>

      <article class="card stack">
        <h2>Después: componente refactorizado</h2>

        <app-product-catalog-page />
      </article>
    </section>
  </div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Lab14Page {}
