const PublishConfirmModal = ({ isOpen, loading, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white rounded-xl p-6 w-[400px]">
        <h2 className="text-xl font-bold">Publish Event</h2>

        <p className="mt-4">Are you sure you want to publish this event?</p>

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-300 rounded-lg"
          >
            No
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-5 py-2 bg-green-600 text-white rounded-lg"
          >
            {loading ? "Publishing..." : "Yes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublishConfirmModal;
