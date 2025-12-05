import { io } from 'socket.io-client'
import { useRoomStore } from '../lib/zustand/use-room.store'
import { useCallback } from 'react'

export const useSocket = () => {

    const { setRoomInfo } = useRoomStore()


    const socket = io('http://localhost:3000/meet', {
        transports: ['websocket', 'polling'],
        autoConnect: true,
    })

    socket.on('connect', () => {
        console.log('success socket')
    })


    const handleCreateRoom = useCallback(() => {
        socket.emit('createRoom', {
            hostName: 'dknife'
        })
        socket.on('roomCreated', (data) => {
            setRoomInfo(data)
        })
    }, [])

    const handleJoinInRoom = useCallback((code: string, name: string) => {
        socket.emit('joinRoom', {
            userName: name,
            roomCode: code,
        })
        socket.on('roomJoined', (data) => {
            setRoomInfo(data)
        })
    }, [])

    const handleGetRoomInfo = useCallback((code: string) => {
        socket.emit('getRoomInfo', { roomCode: code })

        socket.on('roomInfo', (data) => {
            setRoomInfo(data)
        })

    }, [])

    return { handleJoinInRoom, handleCreateRoom, handleGetRoomInfo }
}