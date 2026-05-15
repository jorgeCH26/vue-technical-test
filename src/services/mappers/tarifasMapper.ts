import type {
  Aplicativo,
  AplicativoApiDto,
  CatalogItem,
  CatalogItemApiDto,
  Tarifa,
  TarifaApiDto,
  TarifaApiResponse,
} from '../../types/tarifas'

const asString = (value: unknown, fallback = ''): string => {
  if (typeof value === 'string') return value
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return fallback
}

const asNumber = (value: unknown, fallback = 0): number => {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value))) return Number(value)
  return fallback
}

const asArray = <T>(value: unknown): T[] => {
  return Array.isArray(value) ? (value as T[]) : []
}

export const mapCatalogItem = (dto: CatalogItemApiDto | null | undefined): CatalogItem => {
  return {
    id: asNumber(dto?.id, 0),
    descripcion: asString(dto?.descripcion, ''),
  }
}

export const mapAplicativo = (dto: AplicativoApiDto): Aplicativo => {
  const cuota = asString(dto?.cuotaAplicativo, '').trim()
  return {
    idAplicativo: asNumber(dto?.idAplicativo, 0),
    aplicativo: asString(dto?.aplicativo, ''),
    cuotaAplicativo: cuota ? cuota : undefined,
  }
}

export const mapTarifa = (dto: TarifaApiDto): Tarifa => {
  return {
    idTarifa: asNumber(dto?.idTarifa, 0),
    tarifa: asString(dto?.tarifa, ''),
    concepto: asString(dto?.concepto, ''),
    estatus: mapCatalogItem(dto?.estatus),
    tipoProducto: dto?.tipoProducto ?? null,
    tipoDocumento: mapCatalogItem(dto?.tipoDocumento),
    diaInicio: asString(dto?.diaInicio, ''),
    diaFin: asString(dto?.diaFin, ''),
    importe: asString(dto?.importe, ''),
    fh_ultima_modificacion: asString(dto?.fh_ultima_modificacion, ''),
    aplicativos: asArray<AplicativoApiDto>(dto?.aplicativos).map(mapAplicativo),
  }
}

export const mapTarifasFromResponse = (raw: TarifaApiResponse): Tarifa[] => {
  const dtoTarifas = asArray<TarifaApiDto>(raw.response?.tarifas)
  return dtoTarifas.map(mapTarifa)
}
