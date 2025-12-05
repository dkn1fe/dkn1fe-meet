import { useTime } from "@/shared/hooks/use-time"
import { useRoomStore } from "@/shared/lib/zustand/use-room.store"


export const RoomInfo = () => {

    const { roomInfo } = useRoomStore()
    const { parseRealTime } = useTime()

    if (!roomInfo) return;

    return (
        <div className="flex items-center gap-3 text-white text-lg m-5 font-semibold">
            <p>{parseRealTime()}</p>
            <p>|</p>
            <p>{roomInfo.roomCode}</p>
        </div>
    )
}