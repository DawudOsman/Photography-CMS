import type { CollectionConfig } from 'payload'
import { use } from 'react'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  access: {
    admin: ({req : {user}}) => 
      {
        return user?.role == 'admin'
      }
  },
  fields: [
    // Email added by default
    // Add more fields as needed
    {
      name:'role',
      type: 'select',
      required: true,
      options: ['admin','editor'],
      defaultValue: 'editor'
    }
  ],
}
