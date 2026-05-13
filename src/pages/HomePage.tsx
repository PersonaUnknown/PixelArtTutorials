import NavSection from "../components/NavSection";

/**
 * @description Home page consisting of a basic list of links to various tutorial pages
 */
const HomePage = () => {
    return (
        <main className="bg-surface-a0 min-h-screen text-white">
            <section className="container flex flex-col mx-auto p-4">
                <header className="text-4xl text-center w-full font-semibold">
                    Pixel Art Tutorials
                </header>
                <ul className="space-y-2">
                <NavSection 
                    header="Nature"
                    children={[
                        "Cloud",
                        "Mountain",
                        "Rocks",
                        "Tree",
                        "Water"
                    ]}
                />
                </ul>
            </section>
        </main>
    );
}

export default HomePage;