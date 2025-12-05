

export interface Participant {
    id:string,
    isHost:boolean,
    isMuted:boolean,
    isVideoOff:boolean,
    joinedAt:string,
    name:string,
    socketId:string,
}