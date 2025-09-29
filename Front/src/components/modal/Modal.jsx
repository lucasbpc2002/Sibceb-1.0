const Modal = ({ title, message, onConfirm, onCancel }) => {
    return (
      <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 shadow-lg w-96">
          <h2 className="text-xl font-bold mb-4">{title}</h2>
          <p className="mb-6">{message}</p>
          <div className="flex justify-end space-x-4">
            <button onClick={onCancel} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-800">
              Cancelar
            </button>
            <button onClick={onConfirm} className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
              Confirmar
            </button>
          </div>
        </div>
      </div>
    );
  };
  
export default Modal;  