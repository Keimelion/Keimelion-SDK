import { z } from 'zod'
import { itemSourceUrlSchema } from '../_shared/item-source-fields.js'
import { listsAddProductRequestSchema } from './add-item.js'

// Read only: the API scrapes the page (Open Graph title, image and price) and answers a draft the client
// can edit, then send unchanged to POST /v1/lists/:id/items. A URL already known as an item source is
// drafted from that item without scraping; a page that cannot be scraped still answers a minimal draft
// named after the shop host.
export const listsAddItemFromUrlRequestSchema = z.strictObject({
  sourceUrl: itemSourceUrlSchema,
})

export type ListsAddItemFromUrlRequestInput = z.input<typeof listsAddItemFromUrlRequestSchema>
export type ListsAddItemFromUrlRequestParsed = z.output<typeof listsAddItemFromUrlRequestSchema>

export const listsAddItemFromUrlResponseSchema = z.object({
  draft: listsAddProductRequestSchema,
})

export type ListsAddItemFromUrlResponseInput = z.input<typeof listsAddItemFromUrlResponseSchema>
export type ListsAddItemFromUrlResponseParsed = z.output<typeof listsAddItemFromUrlResponseSchema>
