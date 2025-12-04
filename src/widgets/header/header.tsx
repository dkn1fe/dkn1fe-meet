import { Video } from "lucide-react"
import { Time } from "../../features"


export const Header = () => {
    return (
        <header className="h-full w-full p-5  bg-gradient-to-br from-cyan-500 to-blue-800  ">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <Video size='32' color='white' fill='white' />
                    <h3 className="text-white text-3xl font-semibold">DKNIFE <span className="text-sm text-black">Meet</span></h3>
                </div>
                <Time />
            </div>
        </header>
    )
}