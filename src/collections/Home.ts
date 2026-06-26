import type { Block ,CollectionConfig } from "payload";


export const Home: CollectionConfig = {
  slug: 'home',

access: {
  create: () => true,
  read: () => true,
  update: () => true,
  delete: () => true,
},
    fields: [
        {
            name: 'imageName',
            type: 'text'
        },
        {
            name: 'imageFile',
            type: 'upload',
            relationTo: 'media',
            required: true
        }
    ],
}