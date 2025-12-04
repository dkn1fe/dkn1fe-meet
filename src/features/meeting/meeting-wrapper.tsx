
import { MeetingPicture } from "./meeting-picture"
import { CreateMeeting } from "./create-meeting"


export const MeetingWrapper = () => {
    return (
        <div className="grid grid-cols-1 justify-center items-center lg:grid-cols-2 gap-5">
            <MeetingPicture />
            <CreateMeeting />
        </div>
    )
}