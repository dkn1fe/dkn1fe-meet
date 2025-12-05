import { DeviceSettings } from "@/features"
import { Container } from "@/shared/components"
import { Header } from "@/widgets"
import { useParams } from "react-router"


export const PreRoomPage = () => {

    const { id } = useParams()

    return (
        <div className="flex flex-col gap-3 bg-gray-100 min-h-screen">
            <Header />
            <Container>
                 <DeviceSettings roomCode = {id}/>
            </Container>
        </div>
    )
}