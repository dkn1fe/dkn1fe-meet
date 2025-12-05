import type { RoomInfo } from "@/entities/room-info.entity";
import { create } from "zustand";

interface RoomStore {
    roomInfo:RoomInfo | null,
    setRoomInfo:(info:RoomInfo) => void;
}

export const useRoomStore = create<RoomStore>((set) => ({
    roomInfo:null,
    setRoomInfo:(info:any) => set({roomInfo:info})
}))