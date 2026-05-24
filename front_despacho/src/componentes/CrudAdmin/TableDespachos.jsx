import { useState, useEffect } from "react";
import axios from "axios";
import { Modal } from "./Modal";
import { FormCierreDespacho } from "./FormCierreDespacho";
import { CABECERAS_JSON, RUTAS_API } from "../../config/apiConfig";

export const TableDespachos = () => {
  const [despachos, setDespachos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [despachoSeleccionado, setDespachoSeleccionado] = useState(null);

  const cargarDespachos = async () => {
    try {
      setCargando(true);
      setError("");

      const response = await axios.get(RUTAS_API.despachos, {
        headers: CABECERAS_JSON,
      });

      setDespachos(Array.isArray(response.data) ? response.data : []);
    } catch (errorSolicitud) {
      console.error("Error al cargar despachos:", errorSolicitud);
      setError("No fue posible cargar las órdenes de despacho.");
      setDespachos([]);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDespachos();
  }, []);

  const handleAbrirModal = (despacho) => {
    setDespachoSeleccionado(despacho);
    setOpenModal(true);
  };

  const handleCerrarModal = () => {
    setOpenModal(false);
    setDespachoSeleccionado(null);
  };

  const handleDespachoActualizado = async () => {
    handleCerrarModal();
    await cargarDespachos();
  };

  return (
    <>
      <section className="grid text-center grid-cols-12 mb-8">
        <div className="col-span-12 flex justify-center">
          <div className="col-span-10 p-2 bg-white border border-gray-200 rounded-lg shadow dark:bg-white h-full overflow-hidden">
            <h2 className="text-2xl font-bold text-teal-700 mb-6">
              Órdenes de despacho
            </h2>

            {cargando && (
              <p className="text-slate-600 py-6">Cargando despachos...</p>
            )}

            {error && <p className="text-red-600 font-semibold py-6">{error}</p>}

            {!cargando && !error && (
              <table className="table-fixed">
                <thead>
                  <tr className="py-10">
                    <th className="pr-10">Orden de despacho</th>
                    <th className="pr-10">Orden de compra</th>
                    <th className="pr-10">Dirección de entrega</th>
                    <th className="pr-10">Fecha despacho</th>
                    <th className="pr-10">Patente Camión</th>
                    <th className="pr-10">Estado</th>
                    <th className="pr-10">Intentos</th>
                    <th className="pr-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {despachos.map((despacho) => (
                    <tr key={despacho.idDespacho}>
                      <td className="pr-10 py-10 items-center">
                        {despacho.idDespacho}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        {despacho.idCompra}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        {despacho.direccionCompra}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        {despacho.fechaDespacho}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        {despacho.patenteCamion}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        {despacho.despachado
                          ? "Despacho entregado"
                          : "Despacho pendiente"}
                      </td>
                      <td className="pr-10 py-10 items-center">
                        {despacho.intento}
                      </td>
                      <td>
                        <button
                          onClick={() => handleAbrirModal(despacho)}
                          className="py-1 bg-orange-200 px-8 rounded-xl shadow-md hover:bg-orange-300/70 transition-all duration-300"
                        >
                          Cerrar despacho
                        </button>
                      </td>
                    </tr>
                  ))}

                  {despachos.length === 0 && (
                    <tr>
                      <td colSpan="8" className="py-8 text-slate-500">
                        No existen despachos registrados.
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
        {despachoSeleccionado && (
          <FormCierreDespacho
            despacho={despachoSeleccionado}
            onClose={handleDespachoActualizado}
          />
        )}
      </Modal>
    </>
  );
};
