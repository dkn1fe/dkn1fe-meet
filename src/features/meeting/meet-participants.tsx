import { useRoomStore } from "@/shared/lib/zustand/use-room.store"

export const MeetParticipants = () => {
    const { roomInfo } = useRoomStore()

    if (!roomInfo?.participants) return;

    return (
        <div
            className={`grid grid-cols-${roomInfo.participants.length} gap-5 h-[90%] p-5`}>
            {roomInfo.participants.map(item => (
                <div key={item.id} className="bg-gray-400 relative w-full h-full rounded-xl flex justify-center items-center">
                    <div className="bg-gray-200 w-20 h-20 rounded-full flex justify-center items-center">
                        <p className="text-2xl font-bold">{item.name.slice(0, 1).toUpperCase()}</p>
                    </div>
                    <div className="flex absolute bottom-4 left-6">
                        <p className="text-xl text-white font-semibold">{item.name}</p>
                    </div>
                </div>
            ))}
        </div>
    )

}