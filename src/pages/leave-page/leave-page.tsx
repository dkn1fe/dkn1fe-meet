import { useNavigate } from "react-router"
import { Button } from "@/shared/components/button"
import { Header } from "@/widgets"
import { DoorOpen, ArrowLeft, Home } from "lucide-react"
import { useEffect, useState } from "react"

export const LeavePage = () => {
    const navigate = useNavigate()
    const [timer, setTimer] = useState(60)

    const handleNavigateTo = (type: 'back' | 'main') => type === 'back' ? navigate(-1) : navigate('/')

    useEffect(() => {
        let interval = setInterval(() => {
            setTimer(timer => timer - 1)
        }, 1000)

        return () => {
            clearInterval(interval)
        }
    }, [])

    if (timer <= 0) handleNavigateTo('main')


    return (
        <div className="flex flex-col bg-gradient-to-b from-slate-50 to-blue-50 min-h-screen">
            <Header />
            <div className="p-3 flex items-center gap-3 w-full">
                <div className="bg-gray-200 rounded-full flex items-center shadow-xl justify-center w-12 h-12 mt-2">
                    <p className="text-sm text-black font-semibold">{timer}</p>
                </div>
                <p className="font-semibold">Через {timer} секунд будет автоматический переход на главную страницу</p>
            </div>
            <div className="flex-1 flex items-center justify-center px-4">
                <div className="w-full max-w-md mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">

                        <div className="flex justify-center mb-6">
                            <div className="relative">
                                <div className="absolute -inset-4 bg-red-50 rounded-full animate-pulse opacity-70"></div>
                                <div className="relative bg-gradient-to-br from-red-100 to-orange-100 p-4 rounded-full">
                                    <DoorOpen className="w-16 h-16 text-red-500" />
                                </div>
                            </div>
                        </div>

                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800 mb-2">
                                Вы вышли со встречи
                            </h1>
                        </div>

                        <div className="space-y-4">
                            <Button
                                onClick={() => handleNavigateTo('back')}
                                variant="primary"
                                className="w-full h-12 justify-center gap-3 hover:shadow-lg transition-shadow"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                Вернуться на встречу
                            </Button>

                            <Button
                                onClick={() => handleNavigateTo('main')}
                                className="w-full h-12 justify-center gap-3 border-gray-300 hover:border-blue-400"
                            >
                                <Home className="w-5 h-5" />
                                На главную страницу
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}