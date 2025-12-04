import { ModalProvider } from "@/shared/provider/modal-provider"
import { MeetingWrapper } from "../../features/meeting/meeting-wrapper"
import { Container } from "../../shared/components"
import { Header } from "../../widgets"

export const MainPage = () => {
    return (
        <div className="flex flex-col bg-gray-100 min-h-screen">
            <Header />
            <ModalProvider/>
            <Container>
                <div className="flex flex-col items-center pt-4">
                    <div className="text-center max-w-5xl">
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                            DKNIFE <span className="text-blue-500">Meet</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
                            Присоединяйтесь к встрече мгновенно по ссылке. <br />Не требуется скачивать приложение
                            или проходить долгую регистрацию — просто начните общение.
                        </p>

                    </div>
                </div>
                <MeetingWrapper />
            </Container>
        </div>
    )
}