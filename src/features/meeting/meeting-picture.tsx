import meeting from '../../public/meeting.jpg'

export const MeetingPicture = () => {
    return (
            <div className="relative w-full h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 via-gray-400 to-gray-600 backdrop-blur-2xl rounded-xl shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-700/30 to-transparent rounded-xl"></div>
                </div>
                
                <div className="absolute inset-0 rounded-xl border-2 border-gray-300/30"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-[85%] h-[85%] rounded-xl overflow-hidden border-3 border-white/60 shadow-2xl">
                        <div className="absolute inset-0 backdrop-blur-[1px] bg-black/5"></div>
                        
                        <img
                            src={meeting}
                            alt="Conference"
                            className="w-full h-full object-cover"
                        />
                        
                        <div className="absolute inset-0 bg-black/10"></div>
                    </div>
                </div>
            </div>
    );
};