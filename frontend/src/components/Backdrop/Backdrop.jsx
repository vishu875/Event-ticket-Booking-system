const Backdrop = ({ onClick }) => {
    return <div className="fixed top-0 left-0 h-screen w-full bg-black bg-opacity-75 z-10" onClick={onClick}></div>;
};

export default Backdrop;
