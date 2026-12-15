import { useEffect, useState } from "react";
import { Loader2, ExternalLink, Calendar, Tag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { API_BASE_URL } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { staticBlogs, StaticBlog } from "@/data/staticBlogs";

interface DynamicBlog {
    id: number;
    title: string;
    excerpt: string;
    content: string;
    image_url: string;
    created_at: string;
    isExternal?: false;
}

type CombinedBlog = StaticBlog | DynamicBlog;

export default function Blog() {
    const [dynamicBlogs, setDynamicBlogs] = useState<DynamicBlog[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedBlog, setSelectedBlog] = useState<DynamicBlog | null>(null);

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/blogs.php`);
            const data = await response.json();
            if (data.success) {
                setDynamicBlogs(data.data);
            }
        } catch (error) {
            console.error("Error loading blogs", error);
        } finally {
            setLoading(false);
        }
    };

    // Merge static and dynamic blogs, sort by date (newest first)
    const allBlogs: CombinedBlog[] = [
        ...staticBlogs,
        ...dynamicBlogs,
    ].sort((a, b) => {
        const dateA = 'created_at' in a ? new Date(a.created_at) : new Date(a.date);
        const dateB = 'created_at' in b ? new Date(b.created_at) : new Date(b.date);
        return dateB.getTime() - dateA.getTime();
    });

    const handleBlogClick = (blog: CombinedBlog) => {
        if ('isExternal' in blog && blog.isExternal) {
            // Open external link in new tab
            window.open(blog.url, '_blank', 'noopener,noreferrer');
        } else {
            // Open modal for dynamic blogs
            setSelectedBlog(blog as DynamicBlog);
        }
    };

    const formatDate = (blog: CombinedBlog) => {
        const date = 'created_at' in blog ? new Date(blog.created_at) : new Date(blog.date);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-40 pb-20 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 bg-clip-text text-transparent">
                            Blog & Resources
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                            Explore our latest insights, tips, and industry knowledge about uPVC windows and doors
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="h-8 w-8 animate-spin text-yellow-600" />
                        </div>
                    ) : allBlogs.length === 0 ? (
                        <div className="text-center text-gray-500 py-12">
                            No posts found.
                        </div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {allBlogs.map((blog) => {
                                const isExternal = 'isExternal' in blog && blog.isExternal;
                                const imageUrl = 'image_url' in blog ? blog.image_url : '';

                                return (
                                    <Card
                                        key={'id' in blog ? blog.id : `static-${blog.id}`}
                                        className="group h-full flex flex-col hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border-2 hover:border-yellow-400/50 bg-white dark:bg-gray-800"
                                        onClick={() => handleBlogClick(blog)}
                                    >
                                        {imageUrl ? (
                                            <div className="h-48 w-full overflow-hidden rounded-t-xl bg-gradient-to-br from-yellow-100 to-yellow-50 dark:from-gray-700 dark:to-gray-600 relative">
                                                <img
                                                    src={imageUrl}
                                                    alt={blog.title}
                                                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                />
                                                {isExternal && (
                                                    <div className="absolute top-3 right-3 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                                                        <ExternalLink className="h-3 w-3" />
                                                        External
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="h-48 w-full rounded-t-xl bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 flex items-center justify-center relative">
                                                <div className="text-white text-6xl font-bold opacity-20">
                                                    {blog.title.charAt(0)}
                                                </div>
                                                {isExternal && (
                                                    <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                                                        <ExternalLink className="h-3 w-3" />
                                                        External
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <CardHeader className="flex-1">
                                            <CardTitle className="line-clamp-2 group-hover:text-yellow-600 transition-colors">
                                                {blog.title}
                                            </CardTitle>
                                            <CardDescription className="line-clamp-3 text-gray-600 dark:text-gray-400">
                                                {blog.excerpt}
                                            </CardDescription>
                                        </CardHeader>

                                        <CardContent className="pt-0 space-y-3">
                                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4" />
                                                    <span>{formatDate(blog)}</span>
                                                </div>
                                                {isExternal && 'category' in blog && (
                                                    <Badge variant="outline" className="text-xs">
                                                        <Tag className="h-3 w-3 mr-1" />
                                                        {blog.category}
                                                    </Badge>
                                                )}
                                            </div>

                                            <div className="flex items-center text-yellow-600 font-semibold text-sm group-hover:gap-2 gap-1 transition-all">
                                                {isExternal ? 'Read on Prominance' : 'Read More'}
                                                <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>

            {/* Modal for Dynamic Blogs */}
            <Dialog open={!!selectedBlog} onOpenChange={() => setSelectedBlog(null)}>
                <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl">{selectedBlog?.title}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        {selectedBlog?.image_url && (
                            <img
                                src={selectedBlog.image_url}
                                alt={selectedBlog.title}
                                className="w-full h-64 object-cover rounded-lg"
                            />
                        )}
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Calendar className="h-4 w-4" />
                            <span>{selectedBlog && new Date(selectedBlog.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="prose dark:prose-invert max-w-none">
                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                                {selectedBlog?.content}
                            </p>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <Footer />
        </div>
    );
}
