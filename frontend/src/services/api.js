import { adminApi } from './adminApi'
import { publicApi } from './publicApi'

export const api = {
  ...publicApi,
  ...adminApi,
}
