
import { type Participant } from "./participants.entity"

export interface RoomInfo {
    hostName:string,
    participants:Participant[],
    roomCode:string,
}