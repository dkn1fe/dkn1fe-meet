import { useEffect, useState } from "react"
import { MONTH_ARRAY, WEEK_DAYS } from "../constants"
import { getZero } from "../utils/utils"


export const UseTime = () => {

    const [time, setTime] = useState(new Date())

    useEffect(() => {
        let interval = setInterval(() => {
            setTime(new Date())
        }, 50000)

        return () => {
            clearInterval(interval)
        }
    }, [])

    const parseMonthDay = () => {
        const month = time.getMonth()
        const day = time.getDate();

        return `${getZero(day)} ${MONTH_ARRAY[month]}`
    }

    const parseRealTime = () => {
        const hours = time.getHours()
        const minutes = time.getMinutes()
        const dayOfWeek = time.getDay()

        return `${getZero(hours)}:${getZero(minutes)} • ${WEEK_DAYS[dayOfWeek].toLowerCase()}`
    }

    return { parseMonthDay, parseRealTime }

}