import { Block, CollectionConfig } from "payload";
const projectImageBlock: Block = {
    slug: 'projectImageBlock',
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
export const Projects: CollectionConfig = {
  slug: 'project',

access: {
  create: () => true,
  read: () => true,
  update: () => true,
  delete: () => true,
},

  fields: [
    {
      name: 'project',
      type: 'blocks',
      blocks: [projectImageBlock],
    },
    {
        name: 'ProjectName',
        type:'text'

    }
  ],
}