import { useEffect, useState } from "react";
import PostCard from "./PostCard";
import { getPosts } from "./Services";

function Exercise() {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getPosts();
                setPosts(data);
            } catch (error) {
                console.error("[Component] Gagal menampilkan post:", error);
                setError("Post gagal dimuat. Silakan coba lagi nanti.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <main className={`min-h-screen px-5 py-8 transition-colors sm:px-8 ${isDarkMode ? "bg-gray-900" : "bg-gray-100"}`}>
            <header className="mx-auto mb-8 flex max-w-5xl flex-col items-center gap-4 sm:relative sm:flex-row sm:justify-center">
                <h1 className={`text-center text-3xl font-bold ${isDarkMode ? "text-blue-300" : "text-blue-700"}`}>
                    Post Cards
                </h1>
                <button type="button" onClick={() => setIsDarkMode((currentMode) => !currentMode)} aria-pressed={isDarkMode} 
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2
                    ${isDarkMode 
                        ? "bg-gray-700 text-white hover:bg-gray-600 focus-visible:outline-blue-300" 
                        : "bg-white text-gray-800 shadow hover:bg-gray-200 focus-visible:outline-blue-600"
                    }`}>
                        {isDarkMode ? "Mode Terang" : "Mode Gelap"}
                </button>
            </header>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {isLoading && (
                    <p className={`col-span-full text-center ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        Memuat post...
                    </p>
                )}
                {error && (
                    <p className={`col-span-full text-center ${isDarkMode ? "text-red-400" : "text-red-600"}`} role="alert">
                        {error}
                    </p>
                )}
                {!isLoading && !error && posts.map((post) => (
                    <PostCard
                        key={post.id}
                        title={post.title}
                        body={post.body}
                        isDarkMode={isDarkMode}
                    />
                ))}
            </div>
        </main>
    );
}

export default Exercise;
