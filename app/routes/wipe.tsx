import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import { usePuterStore } from "~/lib/puter";
import { cn, formatSize } from "~/lib/utils";

const WipeApp = () => {
    const { auth, isLoading, error, clearError, fs, ai, kv } = usePuterStore();
    const navigate = useNavigate();
    const [files, setFiles] = useState<FSItem[]>([]);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteMessage, setDeleteMessage] = useState("");

    const loadFiles = async () => {
        try {
            const files = (await fs.readDir("./")) as FSItem[];
            setFiles(files);
        } catch (error) {
            console.error("Error loading files:", error);
        }
    };

    useEffect(() => {
        if (!isLoading) {
            if (!auth.isAuthenticated) {
                navigate("/auth?next=/wipe");
            } else {
                // Check if user came from admin-auth page
                const sessionItem = sessionStorage.getItem("admin-auth-verified");
                if (!sessionItem) {
                    // Redirect to admin-auth page
                    navigate("/admin-auth");
                } else {
                    loadFiles();
                }
            }
        }
    }, [isLoading, auth.isAuthenticated]);

    const handleDeleteFile = async (filePath: string, fileName: string) => {
        try {
            setIsDeleting(true);
            await fs.delete(filePath);
            setDeleteMessage(`Successfully deleted ${fileName}`);
            loadFiles();
        } catch (error) {
            console.error("Error deleting file:", error);
            setDeleteMessage(`Error deleting ${fileName}`);
        } finally {
            setIsDeleting(false);
            setTimeout(() => setDeleteMessage(""), 3000);
        }
    };

    const handleDeleteAll = async () => {
        try {
            setIsDeleting(true);
            for (const file of files) {
                await fs.delete(file.path);
            }
            await kv.flush();
            setDeleteMessage("Successfully wiped all data");
            loadFiles();
        } catch (error) {
            console.error("Error wiping data:", error);
            setDeleteMessage("Error wiping data");
        } finally {
            setIsDeleting(false);
            setTimeout(() => setDeleteMessage(""), 3000);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-pulse text-xl text-gray-600">Loading...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <div className="text-red-500 mb-4">Error: {error}</div>
                <button
                    onClick={clearError}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <nav className="resume-nav max-w-3xl mx-auto mb-4">
                <Link to={"/"} className="back-button">
                    <img src="/icons/back.svg" alt="back" className="w-2.5 h-2.5" />
                    <span className="text-gray-800 text-sm font-semibold">
                        Back to Homepage
                    </span>
                </Link>
            </nav>
            <div className="max-w-3xl mx-auto">
                <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">Data Management</h1>
                        <div className="text-sm text-gray-500">
                            Logged in as: <span className="font-medium">{auth.user?.username}</span>
                        </div>
                    </div>

                    {deleteMessage && (
                        <div className={cn(
                            "mb-4 p-3 rounded-lg text-sm",
                            deleteMessage.includes("Error")
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                        )}>
                            {deleteMessage}
                        </div>
                    )}

                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Files</h2>
                        {files.length === 0 ? (
                            <div className="text-gray-500 text-center py-8">No files found</div>
                        ) : (
                            <div className="border rounded-lg overflow-hidden">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {files.map((file) => (
                                            <tr key={file.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{file.name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatSize(file.size)}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{file.type}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <button
                                                        onClick={() => handleDeleteFile(file.path, file.name)}
                                                        disabled={isDeleting}
                                                        className={cn(
                                                            "text-red-600 hover:text-red-900 transition-colors",
                                                            isDeleting && "opacity-50 cursor-not-allowed"
                                                        )}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    <div className="border-t pt-6">
                        <div className="flex flex-col items-center">
                            <p className="text-gray-600 mb-4 text-center max-w-lg">
                                Warning: This action will delete all files and reset all application data. This cannot be undone.
                            </p>
                            <button
                                onClick={handleDeleteAll}
                                disabled={isDeleting || files.length === 0}
                                className={cn(
                                    "bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors",
                                    (isDeleting || files.length === 0) && "opacity-50 cursor-not-allowed"
                                )}
                            >
                                {isDeleting ? "Deleting..." : "Wipe All Data"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WipeApp;
