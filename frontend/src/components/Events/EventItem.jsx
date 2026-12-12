const EventItem = ({ eventId, title, price, date, userId, creatorId, onDetail }) => {
    const eventDate = new Date(date);
    const isOwner = userId === creatorId;

    return (
        <li className="group mb-6 transform hover:scale-[1.02] transition-all duration-300">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl border border-gray-200 overflow-hidden">
                {/* Header with gradient */}
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="bg-white bg-opacity-20 rounded-full p-2">
                                <span className="text-white text-xl">🎉</span>
                            </div>
                            <h1 className="text-xl font-bold text-white truncate max-w-md">{title}</h1>
                        </div>
                        {isOwner && (
                            <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                                👑 Owner
                            </span>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                        {/* Event Info */}
                        <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                                <span className="text-green-600">💰</span>
                                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold text-lg">
                                    ${price}
                                </span>
                            </div>

                            <div className="flex items-center space-x-2 text-gray-600">
                                <span>📅</span>
                                <div>
                                    <div className="font-medium">
                                        {eventDate.toLocaleDateString('en-US', {
                                            weekday: 'long',
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        {eventDate.toLocaleTimeString('en-US', {
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Button */}
                        <div className="flex-shrink-0">
                            {isOwner ? (
                                <div className="text-center p-4 bg-gray-50 rounded-lg">
                                    <div className="text-2xl mb-2">🏆</div>
                                    <p className="text-gray-600 font-medium">Your Event</p>
                                    <p className="text-sm text-gray-500">Manage in dashboard</p>
                                </div>
                            ) : (
                                <button
                                    className="group bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                                    onClick={() => onDetail(eventId)}
                                >
                                    <span className="flex items-center space-x-2">
                                        <span>👀 View Details</span>
                                        <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};

export default EventItem;
