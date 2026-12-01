import axios from 'axios'

type ValidateWordResponse = {
  exists: boolean
}

const wordApi = axios.create({
  baseURL: 'https://word-api-pied.vercel.app',
})

export const validateWord = async (word: string): Promise<boolean> => {
  const { data } = await wordApi.get<ValidateWordResponse>('/api/validate', {
    params: { word },
  })
  return data.exists
}
