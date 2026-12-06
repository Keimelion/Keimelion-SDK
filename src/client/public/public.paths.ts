export const PublicPaths = {
  GET_LIST: '/v1/public/lists/:slug',
  LIST_INSPIRATION_LISTS: '/v1/public/inspiration-lists',
  CLICK_ITEM_SOURCE: '/v1/public/item-sources/:id/click',
  CREATE_WAITLIST_ENTRY: '/v1/public/waitlist',
  CONFIRM_WAITLIST_ENTRY: '/v1/public/waitlist/confirm',
  UNSUBSCRIBE_WAITLIST_ENTRY: '/v1/public/waitlist/unsubscribe',
} as const
