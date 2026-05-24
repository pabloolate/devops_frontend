const limpiarBarraFinal = (url) => {
  if (!url) return "";
  return url.endsWith("/") ? url.slice(0, -1) : url;
};

const URL_BASE_VENTAS = limpiarBarraFinal(
  import.meta.env.VITE_API_VENTAS_URL || "/api/v1/ventas"
);

const URL_BASE_DESPACHOS = limpiarBarraFinal(
  import.meta.env.VITE_API_DESPACHOS_URL || "/api/v1/despachos"
);

export const CABECERAS_JSON = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

export const RUTAS_API = {
  ventas: URL_BASE_VENTAS,
  ventaPorId: (idVenta) => `${URL_BASE_VENTAS}/${idVenta}`,

  despachos: URL_BASE_DESPACHOS,
  despachoPorId: (idDespacho) => `${URL_BASE_DESPACHOS}/${idDespacho}`,
};
