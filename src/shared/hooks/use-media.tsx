import { useCallback, useEffect, useRef, useState } from "react";
import { MediaController } from "../utils/media";

interface Constraints {
    audio: boolean,
    video: boolean,
}

const { toggleMicrophone, toggleMyVoice } = new MediaController()

export const useMedia = () => {
    const [mediaStreamDevices, setMediaStreamDevices] = useState<MediaStream | null>(null)

    const [isPlayMicro, setIsPlayMicro] = useState(!!mediaStreamDevices)

    const audioRef = useRef<HTMLAudioElement>(new Audio())

    // useEffect(() => {
    //     if (!audioRef.current || !mediaStreamDevices) return;

    //     audioRef.current.srcObject = mediaStreamDevices
    //     audioRef.current.volume = 0.5
    //     audioRef.current.play()

    // }, [mediaStreamDevices])

    const getMedia = async (constraints: Constraints) => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia(constraints)
            setMediaStreamDevices(mediaStream)
            setIsPlayMicro(true)
        }
        catch (e: any) {
            setIsPlayMicro(false)
            throw new Error(e)
        }
    }

    useEffect(() => {
        getMedia({ audio: true, video: false })
    }, [])



    const handleToggleMicrophone = useCallback(() => {
        if (!mediaStreamDevices) return;

        toggleMicrophone(mediaStreamDevices)

        const isEnabledMicrophone = mediaStreamDevices.getTracks()[0].enabled

        setIsPlayMicro(isEnabledMicrophone)
    }, [mediaStreamDevices])


    const handleToggleMyVoice = useCallback(() => {
        if (!audioRef.current || !mediaStreamDevices) return;

        toggleMyVoice(audioRef, mediaStreamDevices)

    }, [audioRef, mediaStreamDevices])



    return { isPlayMicro, audioRef, handleToggleMicrophone, handleToggleMyVoice }

}