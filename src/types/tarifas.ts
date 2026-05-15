export type CatalogItem = {
  id: number
  descripcion: string
}

export type Aplicativo = {
  idAplicativo: number
  aplicativo: string
  cuotaAplicativo?: string
}

// DTOs (shape crudo del endpoint)
export type CatalogItemApiDto = {
  id?: number | string | null
  descripcion?: string | null
}

export type AplicativoApiDto = {
  idAplicativo?: number | string | null
  aplicativo?: string | null
  cuotaAplicativo?: string | null
}

export type TarifaApiDto = {
  idTarifa?: number | string | null
  tarifa?: string | null
  concepto?: string | null
  estatus?: CatalogItemApiDto | null
  tipoProducto?: string | null
  tipoDocumento?: CatalogItemApiDto | null
  diaInicio?: number | string | null
  diaFin?: number | string | null
  importe?: number | string | null
  fh_ultima_modificacion?: string | null
  aplicativos?: AplicativoApiDto[] | null
}

export type Tarifa = {
  idTarifa: number
  tarifa: string
  concepto: string
  estatus: CatalogItem
  tipoProducto: string | null
  tipoDocumento: CatalogItem
  diaInicio: string
  diaFin: string
  importe: string
  fh_ultima_modificacion: string
  aplicativos: Aplicativo[]
}

export type TarifaApiResponse = {
  response?: {
    code?: string
    mensaje?: string
    idRequest?: string
    tarifas?: TarifaApiDto[]
  }
}

export type TarifaSource = 'api' | 'local'

export type TarifaWithSource = Tarifa & {
  __source: TarifaSource
}
