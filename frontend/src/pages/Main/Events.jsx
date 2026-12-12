import { useState, useEffect, useRef, useContext, useCallback, useMemo } from "react";
import { useUserAuth } from "../../hooks/useUserAuth";
import { useLogout } from "../../hooks/useLogout";
import { UserContext } from "../../context/UserContext";
import Modal from "../../components/Modal/Modal";
import Backdrop from "../../components/Backdrop/Backdrop";
import EventList from "../../components/Events/EventList";
import Spinner from "../../components/Spinner/Spinner";
import LazyLoading, { SkeletonLoader, DefaultLoadingSpinner } from "../../components/LazyLoading";
import { graphqlRequest } from "../../utils/axiosInstance";
import { GET_ALL_EVENTS_QUERY, CREATE_EVENT_MUTATION, BOOK_EVENT_MUTATION } from "../../services/eventQuery";
import { validateEventForm } from "../../utils/helper";

const EventsPage = () => {
    useUserAuth();
    const { user } = useContext(UserContext);
    const { handleLogout } = useLogout();

    // Consolidated state management
    const [state, setState] = useState({
        creating: false,
        events: [],
        isLoading: false,
        selectedEvent: null
    });

    // Form refs organized in object
    const titleRef = useRef();
    const priceRef = useRef();
    const dateRef = useRef();
    const descriptionRef = useRef();

    const formRefs = useMemo(() => ({
        title: titleRef,
        price: priceRef,
        date: dateRef,
        description: descriptionRef
    }), [titleRef, priceRef, dateRef, descriptionRef]);

    // Computed values
    const token = localStorage.getItem("token");
    const userId = user?.id || localStorage.getItem("userId");

    // Helper functions
    const updateState = useCallback((updates) => {
        setState(prev => ({ ...prev, ...updates }));
    }, []);

    const clearForm = useCallback(() => {
        Object.values(formRefs).forEach(ref => {
            if (ref.current) ref.current.value = "";
        });
    }, [formRefs]);

    const validateForm = useCallback(() => {
        return validateEventForm(formRefs);
    }, [formRefs]);

    // API calls
    const fetchEvents = useCallback(async () => {
        updateState({ isLoading: true });

        try {
            const res = await graphqlRequest(GET_ALL_EVENTS_QUERY);

            if (res.errors) {
                throw new Error(res.errors[0].message);
            }

            updateState({ events: res.data?.events || [], isLoading: false });
        } catch (err) {
            console.error("Error fetching events:", err);
            updateState({ events: [], isLoading: false });
        }
    }, [updateState]);

    const handleCreateEvent = useCallback(async () => {
        const formData = validateForm();
        if (!formData || !token) {
            if (!token) alert("You must be logged in to create an event");
            return;
        }

        updateState({ creating: false });

        try {
            const res = await graphqlRequest(CREATE_EVENT_MUTATION, {
                eventInput: formData
            });

            if (res.errors) {
                throw new Error(res.errors[0].message);
            }

            if (res.data?.createEvent) {
                updateState({
                    events: [...state.events, res.data.createEvent]
                });
                clearForm();
            }
        } catch (err) {
            console.error("Error creating event:", err);
            alert("Failed to create event: " + err.message);
        }
    }, [token, state.events, validateForm, clearForm, updateState]);

    const handleBookEvent = useCallback(async () => {
        if (!token || !state.selectedEvent) {
            if (!token) alert("You must be logged in to book an event");
            updateState({ selectedEvent: null });
            return;
        }

        try {
            const res = await graphqlRequest(BOOK_EVENT_MUTATION, {
                eventId: state.selectedEvent._id
            });

            if (res.errors) {
                throw new Error(res.errors[0].message);
            }

            updateState({ selectedEvent: null });
            alert("Event booked successfully!");
        } catch (err) {
            console.error("Error booking event:", err);
            alert("Failed to book event: " + err.message);
        }
    }, [token, state.selectedEvent, updateState]);

    // Event handlers
    const handleModalCancel = useCallback(() => {
        updateState({ creating: false, selectedEvent: null });
    }, [updateState]);

    const handleShowDetail = useCallback((id) => {
        const event = state.events.find((e) => e._id === id);
        updateState({ selectedEvent: event });
    }, [state.events, updateState]);

    const handleStartCreating = useCallback(() => {
        updateState({ creating: true });
    }, [updateState]);

    // Effects
    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    // Render helpers
    const renderCreateButton = (className, text) => (
        <button
            className={className}
            onClick={handleStartCreating}
        >
            {text}
        </button>
    );

    const renderLogoutButton = (className, text) => (
        <button
            className={className}
            onClick={handleLogout}
        >
            {text}
        </button>
    );

    const renderEventForm = () => (
        <form className="space-y-6">
            {[
                { id: 'title', label: 'Event Title *', type: 'text', placeholder: 'Enter an exciting event title...', ref: formRefs.title },
                { id: 'price', label: 'Price ($) *', type: 'number', placeholder: '0.00', ref: formRefs.price, props: { min: '0', step: '0.01' } },
                { id: 'date', label: 'Date & Time *', type: 'datetime-local', ref: formRefs.date },
                { id: 'description', label: 'Description *', type: 'textarea', placeholder: 'Describe your event in detail...', ref: formRefs.description, props: { rows: 4 } }
            ].map(({ id, label, type, placeholder, ref, props = {} }) => (
                <div key={id}>
                    <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-2">
                        {label}
                    </label>
                    {type === 'textarea' ? (
                        <textarea
                            id={id}
                            ref={ref}
                            required
                            placeholder={placeholder}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
                            {...props}
                        />
                    ) : (
                        <input
                            type={type}
                            id={id}
                            ref={ref}
                            required
                            placeholder={placeholder}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                            {...props}
                        />
                    )}
                </div>
            ))}
        </form>
    );

    const renderEventDetails = () => (
        <div className="space-y-4">
            <div className="border-l-4 border-purple-500 pl-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{state.selectedEvent.title}</h1>
                <div className="flex items-center space-x-4 text-lg">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                        ${state.selectedEvent.price}
                    </span>
                    <span className="text-gray-600">
                        📅 {new Date(state.selectedEvent.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </span>
                </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-2">📝 Description</h3>
                <p className="text-gray-800 leading-relaxed">{state.selectedEvent.description}</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
            {/* Header Section - Always visible */}
            <div className="bg-white shadow-lg">
                <div className="max-w-7xl mx-auto p-3 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">🎉 Event Hub</h1>

                    {token && (
                        <LazyLoading
                            fallback={<SkeletonLoader lines={1} className="w-48 h-10" />}
                            threshold={0.1}
                            rootMargin="20px"
                        >
                            <div className="flex gap-4">
                                {renderCreateButton(
                                    "bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg",
                                    "✨ Create Event"
                                )}
                                {renderLogoutButton(
                                    "bg-gradient-to-r from-red-600 to-red-400 text-white font-semibold px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg",
                                    "🚪 Logout"
                                )}
                            </div>
                        </LazyLoading>
                    )}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Modals - Load when needed */}
                {(state.creating || state.selectedEvent) && <Backdrop onClick={handleModalCancel} />}

                {state.creating && (
                    <LazyLoading
                        fallback={<DefaultLoadingSpinner size="large" color="purple" />}
                        threshold={0}
                    >
                        <Modal
                            title="✨ Create New Event"
                            canCancel
                            canConfirm
                            onCancel={handleModalCancel}
                            onConfirm={handleCreateEvent}
                            confirmText="Create Event"
                        >
                            {renderEventForm()}
                        </Modal>
                    </LazyLoading>
                )}

                {state.selectedEvent && (
                    <LazyLoading
                        fallback={<DefaultLoadingSpinner size="large" color="purple" />}
                        threshold={0}
                    >
                        <Modal
                            title="📋 Event Details"
                            canCancel
                            canConfirm
                            onCancel={handleModalCancel}
                            onConfirm={handleBookEvent}
                            confirmText={token ? "🎫 Book Now" : "Please Login"}
                        >
                            {renderEventDetails()}
                        </Modal>
                    </LazyLoading>
                )}

                {/* Events Content - Main content with lazy loading */}
                <LazyLoading
                    fallback={
                        <div className="space-y-6">
                            <SkeletonLoader lines={2} showAvatar={false} className="text-center" />
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Array.from({ length: 6 }).map((_, index) => (
                                    <div key={index} className="bg-white rounded-lg shadow-md p-6">
                                        <SkeletonLoader lines={4} showAvatar={true} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    }
                    threshold={0.2}
                    rootMargin="100px"
                >
                    {state.isLoading ? (
                        <div className="flex flex-col items-center justify-center py-16">
                            <Spinner />
                            <p className="mt-4 text-gray-600 font-medium">Loading awesome events...</p>
                        </div>
                    ) : state.events.length === 0 ? (
                        <LazyLoading
                            fallback={
                                <div className="text-center py-16">
                                    <SkeletonLoader lines={3} showAvatar={false} className="max-w-md mx-auto" />
                                </div>
                            }
                            threshold={0.3}
                        >
                            <div className="text-center py-16">
                                <div className="max-w-md mx-auto">
                                    <div className="text-6xl mb-6">🎭</div>
                                    <h3 className="text-2xl font-bold text-gray-700 mb-4">No Events Yet</h3>
                                    <p className="text-gray-600 mb-8">
                                        {token
                                            ? "Be the first to create an amazing event and bring people together!"
                                            : "Login to discover and create incredible events in your community."
                                        }
                                    </p>
                                    {token && renderCreateButton(
                                        "bg-purple-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors duration-200",
                                        "🎯 Create First Event"
                                    )}
                                </div>
                            </div>
                        </LazyLoading>
                    ) : (
                        <div>
                            <LazyLoading
                                fallback={<SkeletonLoader lines={2} showAvatar={false} className="text-center mb-8" />}
                                threshold={0.2}
                            >
                                <div className="text-center mb-8">
                                    <h2 className="text-3xl font-bold text-gray-900 mb-2">🎊 Upcoming Events</h2>
                                    <p className="text-gray-600">
                                        Discover {state.events.length} amazing event{state.events.length !== 1 ? 's' : ''} waiting for you
                                    </p>
                                </div>
                            </LazyLoading>

                            <LazyLoading
                                fallback={
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {Array.from({ length: Math.min(state.events.length, 6) }).map((_, index) => (
                                            <div key={index} className="bg-white rounded-lg shadow-md p-6">
                                                <SkeletonLoader lines={4} showAvatar={true} />
                                            </div>
                                        ))}
                                    </div>
                                }
                                threshold={0.1}
                                rootMargin="50px"
                            >
                                <EventList
                                    events={state.events}
                                    authUserId={userId}
                                    onViewDetail={handleShowDetail}
                                />
                            </LazyLoading>
                        </div>
                    )}
                </LazyLoading>
            </div>
        </div>
    );
};

export default EventsPage;
