import type { FC, ReactNode } from "react"

interface Children {
    children:ReactNode
}

export const Container:FC<Children> = ({children}) => {
    return (
        <div className="w-full max-w-[1640px] m-auto">
            {children}
        </div>
    )
}