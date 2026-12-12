import EventItem from './EventItem';
import LazyLoading, { SkeletonLoader } from '../LazyLoading';

const EventList = ({ events, authUserId, onViewDetail }) => {
    return (
        <div className="max-w-6xl mx-auto">
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6 list-none p-0">
                {events.map((event) => (
                    <LazyLoading
                        key={event._id}
                        fallback={
                            <div className="bg-white rounded-lg shadow-md p-6 h-64">
                                <SkeletonLoader
                                    lines={4}
                                    showAvatar={true}
                                    className="h-full"
                                />
                            </div>
                        }
                        threshold={0.1}
                        rootMargin="100px"
                        className="w-full"
                    >
                        <EventItem
                            eventId={event._id}
                            title={event.title}
                            price={event.price}
                            date={event.date}
                            userId={authUserId}
                            creatorId={event.creator._id}
                            onDetail={onViewDetail}
                        />
                    </LazyLoading>
                ))}
            </ul>
        </div>
    );
};

export default EventList;
