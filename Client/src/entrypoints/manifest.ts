export const manifests: Array<UmbExtensionManifest> = [
  {
    type: 'propertyEditorUi',
    alias: 'Wah.SlugInput',
    name: 'Slug Input',
    element: () => import('../elements/slug.input.element.js'),
    meta: {
			label: 'Slug Input',
			propertyEditorSchemaAlias: 'Umbraco.Plain.Json',
			icon: 'icon-edit',
			group: 'common',
			supportsReadOnly: false,
    }
  }
];
