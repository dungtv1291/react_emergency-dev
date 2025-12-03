export enum MUTATE_KEYS {
  TRANSFER = 'transfer',
  SUPABASE = 'supabase',
  CHAT = 'chat'
}
export enum TRANSFER_MUTATE_SUB_KEYS {
  REQUEST = 'request',
  RESPONSE = 'response'
}
export enum CHAT_MUTATE_SUB_KEYS {
  SEND_FILES_MESSAGE = 'sendFilesMessage'
}
export const createMutateKey = {
  transfer: {
    all: () => [MUTATE_KEYS.TRANSFER],
    request: () => [MUTATE_KEYS.TRANSFER, TRANSFER_MUTATE_SUB_KEYS.REQUEST],
    response: () => [MUTATE_KEYS.TRANSFER, TRANSFER_MUTATE_SUB_KEYS.RESPONSE]
  },
  chat: {
    sendFilesMessage: () => [
      MUTATE_KEYS.CHAT,
      CHAT_MUTATE_SUB_KEYS.SEND_FILES_MESSAGE
    ]
  }
};
