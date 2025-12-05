import { MeetParticipants, RoomInfo, RoomPanel } from "@/features"
import { useSocket } from "@/shared/hooks/use-socket"
import { useEffect } from "react"
import { useParams } from "react-router"

export const MeetRoomPage = () => {

    const { id } = useParams()
    const { handleGetRoomInfo } = useSocket()

    useEffect(() => {
        if (!id) return;

        handleGetRoomInfo(id)
    }, [id])


    return (
        <div className="bg-gray-600 h-screen w-full">
            <MeetParticipants />
            <div className="flex items-center gap-5">
                <RoomInfo />
                <RoomPanel />
            </div>
        </div>
    )
}