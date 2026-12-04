import { z } from 'zod'
import { catalogSlugSchema } from '../_shared/catalog-slug.js'
import { itemWithSourcesDetailSchema } from '../_shared/item-detail.js'
import { paginatedResponseSchema, paginationQuerySchema } from '../_shared/pagination.js'

export const MAX_ITEM_SEARCH_QUERY_LENGTH = 100

const itemSearchQuerySchema = z
  .string()
  .trim()
  .max(
    MAX_ITEM_SEARCH_QUERY_LENGTH,
    `query must contain at most ${String(MAX_ITEM_SEARCH_QUERY_LENGTH)} characters`,
  )
  .transform((value) => (value === '' ? undefined : value))

const itemCategoryFilterSchema = z.union([z.guid().toLowerCase(), catalogSlugSchema], {
  error: 'category must be a category id or a category slug',
})

export const itemsListQuerySchema = paginationQuerySchema.extend({
  query: itemSearchQuerySchema.optional(),
  category: itemCategoryFilterSchema.optional(),
})

export type ItemsListQueryInput = z.input<typeof itemsListQuerySchema>
export type ItemsListQueryParsed = z.output<typeof itemsListQuerySchema>

export const itemsListResponseSchema = paginatedResponseSchema(itemWithSourcesDetailSchema)

export type ItemsListResponseInput = z.input<typeof itemsListResponseSchema>
export type ItemsListResponseParsed = z.output<typeof itemsListResponseSchema>
