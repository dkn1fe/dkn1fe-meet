import { memo, useState } from "react"
import { Button } from "@/shared/components/button"
import { useMedia } from "@/shared/hooks/use-media"
import { Mic, MicOff, Video, Ellipsis, X } from "lucide-react"


export const MicroCameraSettings = memo(() => {
    const { isPlayMicro, audioRef, handleToggleMicrophone, handleToggleMyVoice } = useMedia()

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="flex items-center gap-3 ">
            <div className="bg-white/20 relative rounded-xl gap-2 p-1 flex items-center">
                <Button onClick={() => setIsOpen(!isOpen)} className="bg-transition shadow-lg rounded-xl">
                    {isOpen ? <X color='white' /> : <Ellipsis color='white' />}
                </Button>
                {isOpen && (
                    <div className="absolute -top-10 left-2 rounded-md bg-white/20 p-1">
                        <Button className="bg-transparent text-sm" onClick={handleToggleMyVoice}>
                            Услышать себя
                        </Button>
                    </div>
                )}
                <Button
                    onClick={handleToggleMicrophone}
                    className="bg-white/20 shadow-lg rounded-xl">
                    {isPlayMicro ? <Mic color="white" /> : <MicOff color='white' />}
                </Button>
            </div>
            <Button className="bg-white/20 shadow-lg py-5 rounded-xl">
                <Video color="white" />
            </Button>
            <audio src={audioRef} />
        </div>
    )
})