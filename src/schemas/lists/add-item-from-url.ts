import { z } from 'zod'
import { itemSourceUrlSchema } from '../_shared/item-source-fields.js'

// The API scrapes the page (Open Graph title, image and price) to pre-fill a new item and answers with
// listsAddItemResponseSchema. A page that cannot be scraped still adds a minimal item named after the
// URL; a URL already known as an item source links that item without scraping.
export const listsAddItemFromUrlRequestSchema = z.strictObject({
  sourceUrl: itemSourceUrlSchema,
})

export type ListsAddItemFromUrlRequestInput = z.input<typeof listsAddItemFromUrlRequestSchema>
export type ListsAddItemFromUrlRequestParsed = z.output<typeof listsAddItemFromUrlRequestSchema>
