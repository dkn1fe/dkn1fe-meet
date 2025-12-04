
import { createBrowserRouter } from "react-router"
import { MainPage, TestPage } from "../"
import { PreRoomPage } from "../pre-room-page/pre-room-page"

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
        path:'/pre-room/:id',
        element:<PreRoomPage/>
    }
]

export const router = createBrowserRouter(routes)