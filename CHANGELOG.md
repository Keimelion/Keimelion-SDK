## [1.0.0](https://github.com/Keimelion/Keimelion-SDK/compare/v0.1.0...v1.0.0) (2026-12-19)

### ⚠ BREAKING CHANGES

* adminCollaboratorInviteDetailSchema no longer has isExpired
  (GET /v1/admin/collaborator-invites items). Use inviteStatus === 'expired'.
* first stable release. A breaking change now bumps the major version.
* listsAddItemFromUrlRequestSchema, listsAddItemFromUrlResponseSchema (and their
  Input / Parsed types), client.lists.previewItemFromUrl and ListsPaths.ADD_ITEM_FROM_URL are
  removed (POST /v1/lists/:id/items/from-url no longer exists). Use the items equivalents above.
* ListStatuses, ListStatus and LIST_STATUS_VALUES are removed, as are
  adminListsRestoreResponseSchema (and its Input / Parsed types), client.admin.lists.restore and
  AdminListsPaths.RESTORE (POST /v1/admin/lists/:id/restore no longer exists). List payloads no
  longer carry listStatus, admin list payloads no longer carry deletedAt, and the listStatus sort
  field and the listStatus / deletedAt admin list filters are gone.
* schemas/public drop the waitlist contract (KEI-226) ([#66](https://github.com/Keimelion/Keimelion-SDK/issues/66))

### Features

* client/public add the item source click path (KEI-15) ([#38](https://github.com/Keimelion/Keimelion-SDK/issues/38)) ([c44ad09](https://github.com/Keimelion/Keimelion-SDK/commit/c44ad098ee2540254186d3f862f2b80a7ba60320))
* client/users list, record and remove viewed lists (KEI-267) ([#65](https://github.com/Keimelion/Keimelion-SDK/issues/65)) ([079f92f](https://github.com/Keimelion/Keimelion-SDK/commit/079f92fbbc156cfa471220111ca7575830f77c49))
* enums remove purchased item status and archived list status (KEI-187) ([#19](https://github.com/Keimelion/Keimelion-SDK/issues/19)) ([4436e58](https://github.com/Keimelion/Keimelion-SDK/commit/4436e5816b5c8484ea35c9f85bc09163ca486914))
* enums USERNAME_TAKEN for a username used by another account (KEI-270) ([#67](https://github.com/Keimelion/Keimelion-SDK/issues/67)) ([b6ef6ca](https://github.com/Keimelion/Keimelion-SDK/commit/b6ef6cafa258c3aca8d451f9404e61868479590f))
* schemas + client contract for the 78 remaining API endpoints (KEI-156) ([#6](https://github.com/Keimelion/Keimelion-SDK/issues/6)) ([51a7f00](https://github.com/Keimelion/Keimelion-SDK/commit/51a7f009ce5fa671b23d39072427b7eb71726333))
* schemas/admin/items embed item contributions in the admin item detail (KEI-185) ([#24](https://github.com/Keimelion/Keimelion-SDK/issues/24)) ([4dfe988](https://github.com/Keimelion/Keimelion-SDK/commit/4dfe9880f69b839b948ae316c2dce7aa66456a2a))
* schemas/admin/shops remove isActive from the shop contract (KEI-167) ([#14](https://github.com/Keimelion/Keimelion-SDK/issues/14)) ([1f4dd6e](https://github.com/Keimelion/Keimelion-SDK/commit/1f4dd6e3720f774d686efe1107eaae1e06f7c8cc))
* schemas/admin/stats daily activity stats contract (KEI-244) ([#56](https://github.com/Keimelion/Keimelion-SDK/issues/56)) ([90aa424](https://github.com/Keimelion/Keimelion-SDK/commit/90aa424f16daf3706a5781b6b5bfe7e4b13fb267))
* schemas/admin/users resend invitation, user status and activatedAt (KEI-183) ([#18](https://github.com/Keimelion/Keimelion-SDK/issues/18)) ([9831e4f](https://github.com/Keimelion/Keimelion-SDK/commit/9831e4fe1898a067d4630d35b8a769a2e47945df))
* schemas/admin/users restrict create-user role to staff roles (KEI-176) ([#15](https://github.com/Keimelion/Keimelion-SDK/issues/15)) ([5f9d676](https://github.com/Keimelion/Keimelion-SDK/commit/5f9d67682cd9da67816be35ab2c06882dbc89281))
* schemas/auth add resend-verification, document the refresh EMAIL_NOT_VERIFIED (KEI-188) ([#21](https://github.com/Keimelion/Keimelion-SDK/issues/21)) ([1414831](https://github.com/Keimelion/Keimelion-SDK/commit/1414831ae3e9e6a12eda27abb769ccab23a94c6f))
* schemas/auth expose userId and alreadyVerified on verify-email (KEI-223) ([#36](https://github.com/Keimelion/Keimelion-SDK/issues/36)) ([2a9a0f6](https://github.com/Keimelion/Keimelion-SDK/commit/2a9a0f6c56227d46c4bf2786fe595d411d0eeeec))
* schemas/auth extension codes open an extension session from the web app (KEI-128) ([#81](https://github.com/Keimelion/Keimelion-SDK/issues/81)) ([210f269](https://github.com/Keimelion/Keimelion-SDK/commit/210f2694a6721b563ea7c36a7d0a110d476bd4ec))
* schemas/auth sign in at register, expose the email verification deadline (KEI-224) ([#35](https://github.com/Keimelion/Keimelion-SDK/issues/35)) ([fc4fc1c](https://github.com/Keimelion/Keimelion-SDK/commit/fc4fc1ce29b39b15922a82f0e40b0f103ada43f3))
* schemas/collaborators add decline, summary inviteId, remove/leave error codes (KEI-186) ([#22](https://github.com/Keimelion/Keimelion-SDK/issues/22)) ([cf329e3](https://github.com/Keimelion/Keimelion-SDK/commit/cf329e39de8d4a6c9316ad5c7c86713f36b93fc1))
* schemas/collaborators expired invite status and invite expiry (KEI-240) ([#55](https://github.com/Keimelion/Keimelion-SDK/issues/55)) ([8bc540d](https://github.com/Keimelion/Keimelion-SDK/commit/8bc540d6f793c2c6a3b3e5809d414f2fc6cc4b90))
* schemas/collaborators invite preview, my invitations and resend (KEI-212) ([#50](https://github.com/Keimelion/Keimelion-SDK/issues/50)) ([41fa1b0](https://github.com/Keimelion/Keimelion-SDK/commit/41fa1b005f6ed9aa683fb0dc9a0abc711aa01690))
* schemas/items browse tag filter, tag choices and lists holding an item (KEI-242) ([#54](https://github.com/Keimelion/Keimelion-SDK/issues/54)) ([528eb2b](https://github.com/Keimelion/Keimelion-SDK/commit/528eb2b95a16a02445f952642e02d6e952674803))
* schemas/items move the URL preview to POST /v1/items/from-url (KEI-234) ([#52](https://github.com/Keimelion/Keimelion-SDK/issues/52)) ([5ca39da](https://github.com/Keimelion/Keimelion-SDK/commit/5ca39da73593d165ada921fc58a7b5c4a2246301))
* schemas/items scrapedPriceSchema reads shop price spellings (KEI-126) ([#68](https://github.com/Keimelion/Keimelion-SDK/issues/68)) ([e3a3f44](https://github.com/Keimelion/Keimelion-SDK/commit/e3a3f442ceb62e5d64fdf5c13cf9d56b94f5bf5e))
* schemas/items search query and category filters on the catalog list (KEI-231) ([#46](https://github.com/Keimelion/Keimelion-SDK/issues/46)) ([84f7430](https://github.com/Keimelion/Keimelion-SDK/commit/84f7430e90eac068f7a2579c69af42784a3a48b3))
* schemas/items trending sort and trendingScore on catalog items (KEI-252) ([#60](https://github.com/Keimelion/Keimelion-SDK/issues/60)) ([688ef44](https://github.com/Keimelion/Keimelion-SDK/commit/688ef447c333bf520bc23c00109b5b6e3b3fcc23))
* schemas/list-items add a per-list-item personal customUrl (KEI-184) ([#23](https://github.com/Keimelion/Keimelion-SDK/issues/23)) ([a55f92b](https://github.com/Keimelion/Keimelion-SDK/commit/a55f92b0c726dc802ec7a80b6cf338e89cea78e9))
* schemas/list-items add per-list customName, remove the user item update contract (KEI-170) ([#16](https://github.com/Keimelion/Keimelion-SDK/issues/16)) ([1501d98](https://github.com/Keimelion/Keimelion-SDK/commit/1501d988a17e9343488eb21f244cefa008e216f9))
* schemas/lists add a date-only eventDate and the eventDate sort field (KEI-189) ([#20](https://github.com/Keimelion/Keimelion-SDK/issues/20)) ([c81cdd9](https://github.com/Keimelion/Keimelion-SDK/commit/c81cdd9e25f27abddeb18fdcee115757c98bc2e4))
* schemas/lists add the item from URL request contract (KEI-67) ([#40](https://github.com/Keimelion/Keimelion-SDK/issues/40)) ([2b81726](https://github.com/Keimelion/Keimelion-SDK/commit/2b817267e3d5858b94d49a9fd5fbc1a8d911f6da))
* schemas/lists add-item takes itemId or a gtin product, create contracts removed (KEI-169) ([#17](https://github.com/Keimelion/Keimelion-SDK/issues/17)) ([4f5f2c3](https://github.com/Keimelion/Keimelion-SDK/commit/4f5f2c387b3cadb935645d0b6a4eeb8b31f18c43))
* schemas/lists duplicate a list from an own or inspiration list (KEI-239) ([#53](https://github.com/Keimelion/Keimelion-SDK/issues/53)) ([dc1edb1](https://github.com/Keimelion/Keimelion-SDK/commit/dc1edb1465546c3a2ef126c4f8518eb11dc5c4ff))
* schemas/lists from-url answers an item draft and products take an imageUrl (KEI-206) ([#41](https://github.com/Keimelion/Keimelion-SDK/issues/41)) ([f23c7e1](https://github.com/Keimelion/Keimelion-SDK/commit/f23c7e113a77dae43a5b67d07cbee1fce7d64e71))
* schemas/lists itemCount on each GET /lists entry (KEI-127) ([#69](https://github.com/Keimelion/Keimelion-SDK/issues/69)) ([6cc0994](https://github.com/Keimelion/Keimelion-SDK/commit/6cc0994202081f3c9b42c9612adbaee5d36e4d7a))
* schemas/lists list editor items, visibility and batch reorder (KEI-229) ([#39](https://github.com/Keimelion/Keimelion-SDK/issues/39)) ([01b72ea](https://github.com/Keimelion/Keimelion-SDK/commit/01b72ea4b13ac6de4679c384e5defa0f17f8b4ab))
* schemas/lists owner-only list visibility switch (KEI-233) ([#49](https://github.com/Keimelion/Keimelion-SDK/issues/49)) ([372690e](https://github.com/Keimelion/Keimelion-SDK/commit/372690e5df6e68b18489a97d5afcc5cedef06e17))
* schemas/public add POST /v1/public/waitlist contract (KEI-138) ([#10](https://github.com/Keimelion/Keimelion-SDK/issues/10)) ([c2ecc3e](https://github.com/Keimelion/Keimelion-SDK/commit/c2ecc3ee24928533011cd7ade7eb4cc350a1cc15))
* schemas/public add waitlist double opt-in confirm and unsubscribe contract (KEI-166) ([#11](https://github.com/Keimelion/Keimelion-SDK/issues/11)) ([51ffc5d](https://github.com/Keimelion/Keimelion-SDK/commit/51ffc5d7e3a85f8ed3bcb61e96fa2e5204186a83))
* schemas/public inspiration lists, public list flag and reservation refusal (KEI-215) ([#51](https://github.com/Keimelion/Keimelion-SDK/issues/51)) ([517478a](https://github.com/Keimelion/Keimelion-SDK/commit/517478a3d1bf2969cc3a56792aad578df02548b9))
* schemas/reports report contract, admin moderation schemas and client (KEI-161) ([#3](https://github.com/Keimelion/Keimelion-SDK/issues/3)) ([aa4971e](https://github.com/Keimelion/Keimelion-SDK/commit/aa4971e8b81dd0aaf318a3020a65420801423ae2))
* schemas/users eventDate on the reservation summary list (KEI-258) ([#64](https://github.com/Keimelion/Keimelion-SDK/issues/64)) ([97aaad7](https://github.com/Keimelion/Keimelion-SDK/commit/97aaad7bc3d4599ebdfc1ab75e87e6cedfb6d9c2))
* schemas/users expose and edit the account first name and last name (KEI-232) ([#47](https://github.com/Keimelion/Keimelion-SDK/issues/47)) ([60a8ee3](https://github.com/Keimelion/Keimelion-SDK/commit/60a8ee3597163b01d0886bd000e92a764f9fcb1b))
* schemas/users expose emailPreferences and the account locale (KEI-200) ([#37](https://github.com/Keimelion/Keimelion-SDK/issues/37)) ([3990a21](https://github.com/Keimelion/Keimelion-SDK/commit/3990a21ddcfa19bd64c7897301ca0259b68eaaef))
* schemas/users reservation summary with gift sources, categories and occasion (KEI-213) ([#48](https://github.com/Keimelion/Keimelion-SDK/issues/48)) ([ea17095](https://github.com/Keimelion/Keimelion-SDK/commit/ea17095f4083436ab10324a9d7c2953c030159bd))

### Bug Fixes

* client/http-client rethrow the onUnauthorized ApiError unchanged (KEI-222) ([#31](https://github.com/Keimelion/Keimelion-SDK/issues/31)) ([92f43f9](https://github.com/Keimelion/Keimelion-SDK/commit/92f43f92dd9bd82231f306f2f2b532cb63073521))
* schemas/_shared/email cap emails at 254 characters (KEI-248) ([#59](https://github.com/Keimelion/Keimelion-SDK/issues/59)) ([160baf6](https://github.com/Keimelion/Keimelion-SDK/commit/160baf6a586b6385c32ecd1da0156b491684561b))
* schemas/categories keep the recursive tree type in published declarations (KEI-156) ([#8](https://github.com/Keimelion/Keimelion-SDK/issues/8)) ([9b8a87c](https://github.com/Keimelion/Keimelion-SDK/commit/9b8a87c12a5dc0f70d7e04db477d3002b3b55998))
* schemas/reports reject moving a report back to pending (KEI-161) ([#5](https://github.com/Keimelion/Keimelion-SDK/issues/5)) ([23b81da](https://github.com/Keimelion/Keimelion-SDK/commit/23b81daafed4bb0ebb83e97df39ba4a753195df0))

### Miscellaneous Chores

* release 1.0.0, breaking changes bump the major version (KEI-279) ([#82](https://github.com/Keimelion/Keimelion-SDK/issues/82)) ([e144126](https://github.com/Keimelion/Keimelion-SDK/commit/e1441269d13063275134d1114f67ffdab695961e))

### Code Refactoring

* schemas/admin/collaborator-invites drop isExpired from the invite detail (KEI-247) ([#58](https://github.com/Keimelion/Keimelion-SDK/issues/58)) ([979cee3](https://github.com/Keimelion/Keimelion-SDK/commit/979cee3adcace74a2e4c8c48bf36f2390528b40c))
* schemas/lists drop list status, deletedAt and admin restore (KEI-246) ([#57](https://github.com/Keimelion/Keimelion-SDK/issues/57)) ([563abf2](https://github.com/Keimelion/Keimelion-SDK/commit/563abf208223caa9a6e7761899c56bc4dc7e810a))
* schemas/public drop the waitlist contract (KEI-226) ([#66](https://github.com/Keimelion/Keimelion-SDK/issues/66)) ([972a85d](https://github.com/Keimelion/Keimelion-SDK/commit/972a85df19a1cc131a1a9d162340265e7ca12521))

## [0.1.0](https://github.com/Keimelion/Keimelion-SDK/compare/v0.0.0...v0.1.0) (2026-11-05)

### Features

* @keimelion/sdk scaffold with auth schemas, enums and HTTP client (KEI-115) ([3eae610](https://github.com/Keimelion/Keimelion-SDK/commit/3eae61008af0af5ea5700b578d8556614f0d4991))
* client/_core normalise transport errors, default timeout, ESM-only build (KEI-115) ([e710128](https://github.com/Keimelion/Keimelion-SDK/commit/e710128e0a332cda81266bd191912307f7811c7f))

### Bug Fixes

* client/http-client trim base URL slashes without a polynomial regex (KEI-115) ([13671b0](https://github.com/Keimelion/Keimelion-SDK/commit/13671b0e20d9480250a7b0771a774fc0ce8eadda))
