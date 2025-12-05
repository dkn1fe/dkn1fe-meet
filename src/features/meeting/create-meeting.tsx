import { Button } from "@/shared/components/button"
import { useSocket } from "@/shared/hooks/use-socket";
import { useModalStore } from "@/shared/lib/zustand/use-modal-store";
import { useRoomStore } from "@/shared/lib/zustand/use-room.store";
import { Headset, Users, Video } from 'lucide-react';
import { useEffect } from "react";
import { useNavigate } from "react-router";

export const CreateMeeting = () => {
    const { handleCreateRoom } = useSocket()
    const { setModalType } = useModalStore()
    const { roomInfo } = useRoomStore()

    const navigate = useNavigate()

    useEffect(() => {
        if (!roomInfo) return;

        navigate(`/meet/${roomInfo.roomCode}`)

    }, [roomInfo])

    return (
        <div className="flex flex-col items-center gap-5">
            <h3 className="text-4xl text-center font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">Давай создадим или присоединимся к встрече!</h3>
            <Headset size='120' color='gray' />
            <div className="w-full max-w-md space-y-4">
                <Button
                    onClick={handleCreateRoom}
                    variant='primary'
                    className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                    <Video className="mr-3" size={22} />
                    Создать встречу
                </Button>

                <Button
                    variant='primary'
                    onClick={() => setModalType('join')}
                    className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                    <Users className="mr-3" size={22} />
                    Присоединиться к встрече
                </Button>
            </div>
        </div>
    )
}