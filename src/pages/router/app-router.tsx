import { RouterProvider } from "react-router"
import { router } from './router'
import { ModalProvider } from "@/shared/provider/modal-provider"



export const AppRouter = () => {
    return (
        <>
            <ModalProvider />
            <RouterProvider router={router} />
        </>
    )
}