import type {  RefObject } from "react";


export class MediaController {

  private mediaStream: MediaStream | null | undefined


  toggleMicrophone(mediaStream: MediaStream | null) {
    if (!mediaStream) return;

    const microphone = mediaStream.getAudioTracks()[0]
    microphone.enabled = !microphone.enabled
  }

  toggleMyVoice(audioRef: RefObject<HTMLAudioElement>, mediaStream: MediaStream | null) {
    if (!audioRef || !mediaStream) return;

    if (!audioRef.current.srcObject) {
      audioRef.current.srcObject = mediaStream;
      audioRef.current.volume = 0.5
      audioRef.current.play()
    } else {
      audioRef.current.srcObject = null;
      audioRef.current.pause()
    }
  }

}