import type { Tarifa, TarifaApiResponse } from '../types/tarifas'
import { http } from './httpClient'
import { mapTarifasFromResponse } from './mappers/tarifasMapper'

export const fetchTarifasByIdTarifa = async (
  idTarifa: number,
  signal?: AbortSignal,
): Promise<{ tarifas: Tarifa[]; raw: TarifaApiResponse }> => {
  const payload = { idTarifa: String(idTarifa) }

  const { data } = await http.post<TarifaApiResponse>('/tarifas/consulta', payload, { signal })
  const tarifas = mapTarifasFromResponse(data)
  return { tarifas, raw: data }
}

