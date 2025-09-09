export const manifests: Array<UmbExtensionManifest> = [
  {
    name: "WAHUmbraco Slug Input Entrypoint",
    alias: "WAH.Umbraco.SlugInput.Entrypoint",
    type: "backofficeEntryPoint",
    js: () => import("./entrypoint.js"),
  },
];
