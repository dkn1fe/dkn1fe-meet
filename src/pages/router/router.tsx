
import { createBrowserRouter } from "react-router"
import { MainPage, TestPage } from "../"

const routes = [
    {
     path:'/test',
     element:<TestPage/>
    },
    {
        path:'/',
        element:<MainPage/>
    }
]

export const router = createBrowserRouter(routes)