import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MediaController } from "../utils/media";

interface Constraints {
    audio: boolean,
    video: boolean,
}

export const useMedia = () => {

    const [mediaStreamDevices, setMediaStreamDevices] = useState<MediaStream | null>(null)

    const [isPlayMicro, setIsPlayMicro] = useState(!!mediaStreamDevices)

    const audioRef = useRef(new Audio())

    // useEffect(() => {
    //     if (!audioRef.current || !mediaStreamDevices) return;

    //     audioRef.current.srcObject = mediaStreamDevices
    //     audioRef.current.volume = 0.5
    //     audioRef.current.play()

    // }, [mediaStreamDevices])


    const handleToggleMyVoice = () => {
        if (!audioRef.current || !mediaStreamDevices) return;

        if (!audioRef.current.srcObject) {
            audioRef.current.srcObject = mediaStreamDevices;
            audioRef.current.volume = 0.5
            audioRef.current.play()
        } else {
            audioRef.current.srcObject = null;
            audioRef.current.pause()
        }
    }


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


    const handleToggleMicrophone = () => {
        if (!mediaStreamDevices) return;

        const microphone = mediaStreamDevices.getAudioTracks()[0]
        microphone.enabled = !microphone.enabled

        setIsPlayMicro(microphone.enabled)

    }

    useEffect(() => {
        getMedia({ audio: true, video: false })
    }, [])




    return { isPlayMicro, audioRef, handleToggleMicrophone, handleToggleMyVoice }


}