const Modal = ({ title, children, canCancel, canConfirm, onCancel, onConfirm, confirmText = 'Confirm' }) => {
    return (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-11/12 md:w-2/5 max-w-2xl bg-white rounded-2xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto">
            <header className="px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-t-2xl">
                <h1 className="m-0 text-xl font-bold">{title}</h1>
            </header>
            <section className="p-6">
                {children}
            </section>
            <section className="px-6 py-4 bg-gray-50 rounded-b-2xl flex justify-end space-x-3">
                {canCancel && (
                    <button
                        className="px-6 py-2 border border-gray-300 text-gray-700 bg-white rounded-lg font-medium hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}
                {canConfirm && (
                    <button
                        className="px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </button>
                )}
            </section>
        </div>
    );
};

export default Modal;
