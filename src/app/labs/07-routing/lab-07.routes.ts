import type { Routes } from "@angular/router";

const routes: Routes = [
  {
    path: "",
    loadComponent: () => import("./routing-lab-shell"),
    children: [
      {
        path: "products",
        loadComponent: () => import("./product-list-page"),
      },
      {
        path: "products/:productId",
        loadComponent: () => import("./product-detail-page"),
      },
      // TODO: redirige la raíz a products y declara las rutas de listado y detalle.
      { path: "**", loadComponent: () => import("./local-not-found-page") },
    ],
  },
];

export default routes;
