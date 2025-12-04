

export class MediaController {

  private mediaStream: MediaStream | null

  constructor(mediaStream: MediaStream | null) {
    this.mediaStream = mediaStream
  }


  handleToggleMicrophone() {
    if (!this.mediaStream) return;

    const microphone = this.mediaStream.getAudioTracks()[0]
    microphone.enabled = !microphone.enabled
  }

}