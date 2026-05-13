import YouTube from "react-youtube";
import cloudTutorial from "../../assets/cloud-dotdedi.jpg";
import cloudTutorialTwo from "../../assets/cloud-luisludic.jpg";
import BackButton from "../../components/BackButton";

/**
 * @description Tutorial page for drawing various pixel art clouds
 */
const CloudTutorial = () => {
    return (
        <main className="bg-surface-a0 min-h-screen p-4 text-white space-y-4">
            <header className="w-full flex flex-row items-center">
                <BackButton />
                <h2 className="text-4xl text-center font-semibold flex-1">
                    Cloud Tutorial
                </h2>
            </header>
            <section className="flex justify-center">
                <div className="flex flex-col gap-4">
                    <YouTube videoId="qBJ769oOaNs" />
                    <img src={cloudTutorial} alt="cloud-dotdedi" className="responsive-image" />
                    <img src={cloudTutorialTwo} alt="cloud-dotdedi" className="responsive-image" />
                </div>
            </section>
        </main>
    );
}

export default CloudTutorial;