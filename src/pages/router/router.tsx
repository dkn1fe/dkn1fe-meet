
import { createBrowserRouter } from "react-router"
import { LeavePage, MainPage, TestPage,PreRoomPage,MeetRoomPage } from "../"

const routes = [
    {
     path:'/test',
     element:<TestPage/>
    },
    {
        path:'/',
        element:<MainPage/>
    },
    {
        path:'/leave',
        element:<LeavePage/>
    },
    {
        path:'/pre-room/:id',
        element:<PreRoomPage/>
    },
    {
        path:'meet/:id',
        element:<MeetRoomPage/>
    }
]

export const router = createBrowserRouter(routes)