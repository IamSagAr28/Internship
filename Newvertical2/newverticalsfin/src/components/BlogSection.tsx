import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { staticBlogs } from "@/data/staticBlogs";

export default function BlogSection() {
    // Show only the latest 3 blogs
    const latestBlogs = staticBlogs.slice(0, 3);

    return (
        <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
                            Latest from Our Blog
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">
                            Stay updated with the latest trends, guides, and innovations in the uPVC windows and doors industry.
                        </p>
                    </div>
                    <Link to="/blog" className="hidden md:block">
                        <Button variant="outline" className="group border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-white">
                            View All Posts
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {latestBlogs.map((blog) => (
                        <Link key={blog.id} to="/blog" className="group">
                            <Card className="h-full overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-gray-800">
                                <div className="h-56 overflow-hidden relative">
                                    <img
                                        src={blog.image_url}
                                        alt={blog.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=2070&auto=format&fit=crop";
                                        }}
                                    />
                                    <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                                        <ExternalLink className="h-3 w-3" />
                                        Resource
                                    </div>
                                </div>
                                <CardHeader>
                                    <div className="text-yellow-600 text-sm font-semibold mb-2">{new Date(blog.date).toLocaleDateString()}</div>
                                    <CardTitle className="line-clamp-2 text-xl group-hover:text-yellow-600 transition-colors">
                                        {blog.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 dark:text-gray-400 line-clamp-2 text-sm">
                                        {blog.excerpt}
                                    </p>
                                    <div className="mt-4 flex items-center text-yellow-600 font-bold text-sm">
                                        Read More <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link to="/blog">
                        <Button className="bg-yellow-500 hover:bg-yellow-600 text-white w-full">
                            View All Posts
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
