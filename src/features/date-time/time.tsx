import { useTime } from "../../shared/hooks/use-time"



export const Time = () => {

    const { parseMonthDay, parseRealTime } = useTime()

    return (
        <div className="flex items-center gap-3 text-gray-200">
            <h3 className="text-lg">{parseRealTime()},</h3>
            <h3 className="text-lg">{parseMonthDay()}</h3>
        </div>
    )
}