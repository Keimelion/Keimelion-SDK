import { z } from 'zod'
import { collaboratorDetailSchema } from '../_shared/list-member.js'

// Minimum delay between two emails of one invitation (creation or previous resend).
export const COLLAB_INVITE_RESEND_COOLDOWN_SECONDS = 900

// A resend rotates the token: the link of the previous email stops working.
export const collaboratorsResendInviteResponseSchema = z.object({
  invite: collaboratorDetailSchema,
})

export type CollaboratorsResendInviteResponseInput = z.input<
  typeof collaboratorsResendInviteResponseSchema
>
export type CollaboratorsResendInviteResponseParsed = z.output<
  typeof collaboratorsResendInviteResponseSchema
>
