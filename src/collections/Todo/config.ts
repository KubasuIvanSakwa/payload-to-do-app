import { CollectionConfig } from 'payload'

export const ToDo: CollectionConfig = {
  slug: 'todo',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
        name: 'slug',
        type: 'text',
        required: true,
    },
    {
        name: 'content',
        type: 'richText',
        required: true,
    },
    {
        name: 'summary',
        type: 'text',
        required: true,
    },
    {
        name: 'startDate',
        type: 'date',
    },
    {
        name: 'finishDate',
        type: 'date',
    },
    {
      name: 'status',
      type: 'select',
      options: ['done', 'in-progress', 'not-started'],
      required: true,
    },
  ],
}
