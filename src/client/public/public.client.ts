import { HttpMethod } from '../../enums/http.js'
import { noContentResponseSchema } from '../../schemas/_shared/no-content.js'
import type { NoContentResponseParsed } from '../../schemas/_shared/no-content.js'
import type { WaitlistConfirmRequestInput } from '../../schemas/public/confirm-waitlist-entry.js'
import { waitlistCreateResponseSchema } from '../../schemas/public/create-waitlist-entry.js'
import type {
  WaitlistCreateRequestInput,
  WaitlistCreateResponseParsed,
} from '../../schemas/public/create-waitlist-entry.js'
import { publicListsGetResponseSchema } from '../../schemas/public/get-public-list.js'
import type { PublicListsGetResponseParsed } from '../../schemas/public/get-public-list.js'
import { inspirationListsListResponseSchema } from '../../schemas/public/list-inspiration-lists.js'
import type { InspirationListsListResponseParsed } from '../../schemas/public/list-inspiration-lists.js'
import type { WaitlistUnsubscribeRequestInput } from '../../schemas/public/unsubscribe-waitlist-entry.js'
import { RequestAuthMode } from '../_core/http-client.js'
import type { HttpClient } from '../_core/http-client.js'
import { PublicPaths } from './public.paths.js'

export interface PublicClient {
  getList(slug: string): Promise<PublicListsGetResponseParsed>
  listInspirationLists(): Promise<InspirationListsListResponseParsed>
  createWaitlistEntry(input: WaitlistCreateRequestInput): Promise<WaitlistCreateResponseParsed>
  confirmWaitlistEntry(input: WaitlistConfirmRequestInput): Promise<NoContentResponseParsed>
  unsubscribeWaitlistEntry(input: WaitlistUnsubscribeRequestInput): Promise<NoContentResponseParsed>
}

export function createPublicClient(http: HttpClient): PublicClient {
  return {
    getList: (slug) =>
      http.request({
        method: HttpMethod.GET,
        path: PublicPaths.GET_LIST,
        pathParams: { slug },
        auth: RequestAuthMode.NONE,
        responseSchema: publicListsGetResponseSchema,
      }),
    listInspirationLists: () =>
      http.request({
        method: HttpMethod.GET,
        path: PublicPaths.LIST_INSPIRATION_LISTS,
        auth: RequestAuthMode.NONE,
        responseSchema: inspirationListsListResponseSchema,
      }),
    createWaitlistEntry: (input) =>
      http.request({
        method: HttpMethod.POST,
        path: PublicPaths.CREATE_WAITLIST_ENTRY,
        body: input,
        auth: RequestAuthMode.NONE,
        responseSchema: waitlistCreateResponseSchema,
      }),
    confirmWaitlistEntry: (input) =>
      http.request({
        method: HttpMethod.POST,
        path: PublicPaths.CONFIRM_WAITLIST_ENTRY,
        body: input,
        auth: RequestAuthMode.NONE,
        responseSchema: noContentResponseSchema,
      }),
    unsubscribeWaitlistEntry: (input) =>
      http.request({
        method: HttpMethod.POST,
        path: PublicPaths.UNSUBSCRIBE_WAITLIST_ENTRY,
        body: input,
        auth: RequestAuthMode.NONE,
        responseSchema: noContentResponseSchema,
      }),
  }
}
