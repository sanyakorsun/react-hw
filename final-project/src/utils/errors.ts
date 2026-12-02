import { isAxiosError } from "axios"

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.response) return `Помилка сервера (${error.response.status})`
    return "Не вдалося зв'язатися із сервером. Переконайтесь, що json-server запущено (npm run server)."
  }
  if (error instanceof Error) return error.message
  return "Невідома помилка"
}
