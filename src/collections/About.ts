import { Block, CollectionConfig } from "payload";

const aboutBlockChild: Block = {

    slug: 'aboutBlockChild',
    fields: [
        {
            name: 'content',
            type: 'text'
        },
        {
            name: 'imageFile',
            type: 'upload',
            relationTo: 'media',
        }
    ],
}



export const About: CollectionConfig = {
  slug: 'about',

access: {
  create: () => true,
  read: () => true,
  update: () => true,
  delete: () => true,
},

    fields: [
        {
            name: 'title', // ← Removed leading space
            type: 'text'
        },
        {
            name: 'blocks',
            type: 'blocks',
            blocks: [aboutBlockChild]
        }
    ]
}