import { useState, useEffect } from "react";
import axios from "axios";
import { Modal } from "./Modal";
import { FormDespacho } from "./FormDespacho";
import { CABECERAS_JSON, RUTAS_API } from "../../config/apiConfig";

export const TableCompras = () => {
  const [ventas, setVentas] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [ventaSeleccionada, setVentaSeleccionada] = useState(null);

  const cargarCompras = async () => {
    try {
      setCargando(true);
      setError("");

      const response = await axios.get(RUTAS_API.ventas, {
        headers: CABECERAS_JSON,
      });

      setVentas(Array.isArray(response.data) ? response.data : []);
    } catch (errorSolicitud) {
      console.error("Error al cargar ventas:", errorSolicitud);
      setError("No fue posible cargar las órdenes de compra.");
      setVentas([]);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarCompras();
  }, []);

  const handleAbrirModal = (venta) => {
    setVentaSeleccionada(venta);
    setOpenModal(true);
  };

  const handleCerrarModal = () => {
    setOpenModal(false);
    setVentaSeleccionada(null);
  };

  const handleDespachoCreado = async () => {
    handleCerrarModal();
    await cargarCompras();
  };

  const ventasPendientes = ventas.filter((venta) => !venta.despachoGenerado);

  return (
    <>
      <section className="grid text-center grid-cols-12 mb-8">
        <div className="col-span-12 flex justify-center">
          <div className="col-span-10 p-2 bg-white border border-gray-200 rounded-lg shadow dark:bg-white h-full overflow-hidden">
            <h2 className="text-2xl font-bold text-teal-700 mb-6">
              Órdenes de compra pendientes
            </h2>

            {cargando && (
              <p className="text-slate-600 py-6">Cargando compras...</p>
            )}

            {error && <p className="text-red-600 font-semibold py-6">{error}</p>}

            {!cargando && !error && (
              <table className="table-fixed">
                <thead>
                  <tr className="py-10">
                    <th className="pr-10">Orden de compra</th>
                    <th className="pr-10">Dirección</th>
                    <th className="pr-10">Fecha de compra</th>
                    <th className="pr-10">Valor total</th>
                    <th className="pr-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {ventasPendientes.map((venta) => (
                    <tr key={venta.idVenta}>
                      <td className="pr-10 py-10 items-center">
                        {venta.idVenta}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        {venta.direccionCompra}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        {venta.fechaCompra}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        ${venta.valorCompra}
                      </td>
                      <td>
                        <button
                          onClick={() => handleAbrirModal(venta)}
                          className="py-1 bg-orange-200 px-8 rounded-xl shadow-md hover:bg-orange-300/70 transition-all duration-300"
                        >
                          Generar Despacho
                        </button>
                      </td>
                    </tr>
                  ))}

                  {ventasPendientes.length === 0 && (
                    <tr>
                      <td colSpan="5" className="py-8 text-slate-500">
                        No existen compras pendientes de despacho.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>

      <Modal onClose={handleCerrarModal} open={openModal}>
        {ventaSeleccionada && (
          <FormDespacho
            venta={ventaSeleccionada}
            onClose={handleDespachoCreado}
          />
        )}
      </Modal>
    </>
  );
};
