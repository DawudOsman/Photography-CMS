import { Block,CollectionConfig } from "payload";

export const Contact: CollectionConfig = {
  slug: 'contact',

  access: {
   create: () => true,
  read: () => true,
  update: () => true,
  delete: () => true,
  },

  fields: [
    {
      name: 'Email',
      type: 'text',
      
    },
    {
        name:'SocialMediaLink',
        type:'text'
    },
    {
      name: 'Name',
      type: 'text'
    }
  ],
}