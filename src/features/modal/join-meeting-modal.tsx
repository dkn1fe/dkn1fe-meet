import { useState } from "react"
import { ModalLayout } from "@/shared/layout/modal-layout"
import { useModalStore } from "@/shared/lib/zustand/use-modal-store"
import { Input } from "@/shared/components/input"
import { Button } from "@/shared/components/button"
import { useNavigate } from "react-router"


export const JoinMeetingModal = () => {
    const { modalType, onCloseModal } = useModalStore()
    const [joinCode,setJoinCode] = useState('')

    const navigate = useNavigate()
 
    const navigateInRoom = () => navigate(`/pre-room/${joinCode}`) 

    return (
        <ModalLayout isOpen={modalType === 'join'} onClose={onCloseModal}>
            <div className="w-[500px] h-[200px] p-3 flex flex-col text-center gap-4 bg-white rounded-md shadow-xl">
                <h3 className="text-2xl">Вы хотите присоединиться к встрече!</h3>
                <p className="text-sm text-gray-500">Введите код встречи чтобы присоединиться к ней</p>
                <Input onChange={e => setJoinCode(e.target.value)} placeholder="Введите код" className="rounded-md py-3" />
                <Button onClick={() => navigateInRoom()} disabled = {!joinCode} className="w-full py-5 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200">Присоединиться</Button>
            </div>
        </ModalLayout>
    )
}