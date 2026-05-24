import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import axios from "axios";
import { CABECERAS_JSON, RUTAS_API } from "../../config/apiConfig";

export const FormDespacho = ({ venta, onClose }) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    const datosDespacho = {
      fechaDespacho: data.fechaDespacho,
      patenteCamion: data.patenteCamion,
      intento: 0,
      despachado: false,
      idCompra: venta.idVenta,
      direccionCompra: venta.direccionCompra,
      valorCompra: venta.valorCompra,
    };

    const datosVenta = {
      despachoGenerado: true,
    };

    try {
      await axios.put(RUTAS_API.ventaPorId(venta.idVenta), datosVenta, {
        headers: CABECERAS_JSON,
      });

      await axios.post(RUTAS_API.despachos, datosDespacho, {
        headers: CABECERAS_JSON,
      });

      await Swal.fire({
        title: "Despacho registrado 🛻",
        text: "El despacho ha sido generado con éxito en la base de datos.",
        icon: "success",
        confirmButtonText: "Aceptar",
      });

      onClose();
    } catch (errorSolicitud) {
      console.error("Error al generar despacho:", errorSolicitud);

      await Swal.fire({
        title: "Error",
        text: "No fue posible generar el despacho.",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col justify-center text-center px-24 text-xl"
      >
        <div className="mx-auto text-3xl font-bold mb-10 text-teal-600">
          Ingreso de orden de despacho
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Fecha de despacho</label>
          <input
            type="date"
            placeholder="Ingresa fecha de despacho"
            className="border border-gray-300 rounded-lg block w-full p-1"
            {...register("fechaDespacho", { required: true })}
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Patente de camión</label>
          <input
            type="text"
            placeholder="Ingresa patente de camión"
            className="border border-gray-300 rounded-lg block w-full p-1"
            {...register("patenteCamion", { required: true })}
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">
            Orden de compra asociada
          </label>
          <input
            type="number"
            disabled={true}
            value={venta.idVenta}
            className="border border-gray-300 rounded-lg block w-full text-slate-400 p-1"
            readOnly
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Dirección de entrega</label>
          <input
            type="text"
            disabled={true}
            value={venta.direccionCompra}
            className="border border-gray-300 rounded-lg block w-full text-slate-400 p-1"
            readOnly
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Valor de compra</label>
          <input
            type="number"
            value={venta.valorCompra}
            className="border border-gray-300 rounded-lg block w-full text-slate-400 p-1"
            disabled={true}
            readOnly
          />
        </div>

        <button
          className="py-6 px-14 rounded-lg bg-teal-600 text-white font-bold mb-14"
          type="submit"
        >
          Asignar despacho
        </button>
      </form>
    </>
  );
};
