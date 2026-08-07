const Notification = ({ show, type, message, onClose }) => {
  if (!show) return null;

  return (
    <div className="fixed top-5 right-5 z-50 animate-slide-in">
      <div
        className={`min-w-[350px] rounded-lg shadow-xl px-5 py-4 flex justify-between items-center

        ${type === "success" ? "bg-green-600" : "bg-red-600"}

        text-white`}
      >
        <p>{message}</p>

        <button onClick={onClose} className="ml-5 text-xl">
          ×
        </button>
      </div>
    </div>
  );
};

export default Notification;
