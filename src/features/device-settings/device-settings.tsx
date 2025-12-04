import { Input } from "@/shared/components/input"
import { MicroCameraSettings } from "./micro-camera-settings"
import { Button } from "@/shared/components/button"
import { useState } from "react"

export const DeviceSettings = () => {

    const [name, setName] = useState('')

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-5">
            <div className="w-[90%] flex flex-col items-center justify-end rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 h-[400px] shadow-xl">
                <MicroCameraSettings />
            </div>
            <div className="flex flex-col gap-10 ">
                <h3 className="text-5xl font-semibold text-center">Как тебя называть на встрече?</h3>
                <Input onChange={e => setName(e.target.value)} className="py-6 border border-gray-400 max-w-[80%] m-auto" placeholder="Введите имя" />
                <Button disabled={!name} className="w-full py-6 font-semibold bg-blue-600 max-w-[80%] m-auto">Присоединиться</Button>
            </div>
        </div>
    )
}