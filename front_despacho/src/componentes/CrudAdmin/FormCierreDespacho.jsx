import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import axios from "axios";
import { CABECERAS_JSON, RUTAS_API } from "../../config/apiConfig";

export const FormCierreDespacho = ({ despacho, onClose }) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    const datosDespacho = {
      intento: Number(data.intento),
      despachado: data.despachado === "true",
    };

    try {
      await axios.put(
        RUTAS_API.despachoPorId(despacho.idDespacho),
        datosDespacho,
        {
          headers: CABECERAS_JSON,
        }
      );

      await Swal.fire({
        title: "Despacho modificado 🛻",
        text: "El despacho ha sido modificado exitosamente.",
        icon: "success",
        confirmButtonText: "Aceptar",
      });

      onClose();
    } catch (errorSolicitud) {
      console.error("Error al modificar despacho:", errorSolicitud);

      await Swal.fire({
        title: "Error",
        text: "No fue posible modificar el despacho.",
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
          Editar y cierre de despacho
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">ID despacho</label>
          <input
            disabled={true}
            type="text"
            className="border border-gray-300 rounded-lg block w-full p-1 text-slate-400"
            value={despacho.idDespacho}
            readOnly
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Fecha despacho</label>
          <input
            type="date"
            className="border border-gray-300 rounded-lg block w-full text-slate-400 p-1"
            value={despacho.fechaDespacho || ""}
            disabled={true}
            readOnly
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Patente Camión</label>
          <input
            type="text"
            disabled={true}
            value={despacho.patenteCamion || ""}
            className="border border-gray-300 rounded-lg block w-full text-slate-400 p-1"
            readOnly
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Intentos de entrega</label>
          <input
            type="number"
            min="0"
            defaultValue={despacho.intento ?? 0}
            className="border border-gray-300 rounded-lg block w-full p-1"
            {...register("intento", { required: true })}
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Despacho entregado</label>
          <select
            defaultValue={String(Boolean(despacho.despachado))}
            className="border border-gray-300 rounded-lg block w-full p-1"
            {...register("despachado", { required: true })}
          >
            <option value="false">Despacho abierto</option>
            <option value="true">Cerrar despacho</option>
          </select>
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">ID Compra</label>
          <input
            type="text"
            className="border border-gray-300 rounded-lg block w-full text-slate-400 p-1"
            disabled={true}
            value={despacho.idCompra || ""}
            readOnly
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Dirección Compra</label>
          <input
            type="text"
            className="border border-gray-300 rounded-lg block w-full text-slate-400 p-1"
            disabled={true}
            value={despacho.direccionCompra || ""}
            readOnly
          />
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2">Valor Compra</label>
          <input
            type="text"
            className="border border-gray-300 rounded-lg block w-full text-slate-400 p-1"
            disabled={true}
            value={despacho.valorCompra || ""}
            readOnly
          />
        </div>

        <button
          className="py-6 px-14 rounded-lg bg-teal-600 text-white font-bold mb-14"
          type="submit"
        >
          Modificar Despacho
        </button>
      </form>
    </>
  );
};
