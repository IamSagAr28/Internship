import { useEffect, useState } from "react";
import { Loader2, Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { API_BASE_URL, authHeaders } from "@/lib/api";

interface Blog {
    id: number;
    title: string;
    excerpt: string;
    content: string;
    image_url: string;
    created_at: string;
}

export default function AdminBlogs() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        title: "",
        excerpt: "",
        content: "",
        image_url: "",
    });

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            // GET is public, so no auth needed strictly, but good practice
            const response = await fetch(`${API_BASE_URL}/blogs.php`);
            const data = await response.json();
            if (data.success) {
                setBlogs(data.data);
            }
        } catch (error) {
            toast.error("Error loading blogs");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const method = editId ? "PUT" : "POST";
            const payload = editId ? { ...formData, id: editId } : formData;

            const response = await fetch(`${API_BASE_URL}/blogs.php`, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    ...authHeaders(),
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (data.success) {
                toast.success(editId ? "Blog updated" : "Blog created");
                fetchBlogs();
                resetForm();
            } else {
                toast.error("Failed: " + data.message);
            }
        } catch (error) {
            toast.error("Error saving blog");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this blog?")) return;

        try {
            const response = await fetch(`${API_BASE_URL}/blogs.php?id=${id}`, {
                method: "DELETE",
                headers: authHeaders(),
            });
            const data = await response.json();
            if (data.success) {
                toast.success("Blog deleted");
                fetchBlogs();
            }
        } catch (error) {
            toast.error("Error deleting blog");
        }
    };

    const startEdit = (blog: Blog) => {
        setEditId(blog.id);
        setFormData({
            title: blog.title,
            excerpt: blog.excerpt,
            content: blog.content,
            image_url: blog.image_url,
        });
        setIsEditing(true);
    };

    const resetForm = () => {
        setIsEditing(false);
        setEditId(null);
        setFormData({ title: "", excerpt: "", content: "", image_url: "" });
    };

    if (loading && blogs.length === 0 && !isEditing) {
        return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Manage Blogs</h2>
                {!isEditing && (
                    <Button onClick={() => setIsEditing(true)}>
                        <Plus className="mr-2 h-4 w-4" /> New Post
                    </Button>
                )}
            </div>

            {isEditing ? (
                <Card>
                    <CardHeader>
                        <CardTitle>{editId ? "Edit Blog" : "Create New Blog"}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label>Title</Label>
                                <Input
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Image URL</Label>
                                <Input
                                    value={formData.image_url}
                                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                    placeholder="https://..."
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Excerpt (Short summary)</Label>
                                <Textarea
                                    value={formData.excerpt}
                                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                    rows={2}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Content</Label>
                                <Textarea
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    rows={10}
                                    required
                                />
                            </div>
                            <div className="flex gap-2 justify-end">
                                <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>
                                <Button type="submit" disabled={loading}>
                                    {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                                    Save Post
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {blogs.map((blog) => (
                        <Card key={blog.id} className="flex flex-col">
                            {blog.image_url && (
                                <div className="h-48 w-full overflow-hidden rounded-t-xl bg-gray-100">
                                    <img src={blog.image_url} alt={blog.title} className="h-full w-full object-cover" />
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle className="line-clamp-1">{blog.title}</CardTitle>
                                <CardDescription className="line-clamp-2">{blog.excerpt}</CardDescription>
                            </CardHeader>
                            <CardContent className="mt-auto flex justify-end gap-2 pt-0">
                                <Button size="icon" variant="ghost" onClick={() => startEdit(blog)}>
                                    <Pencil className="h-4 w-4" />
                                </Button>
                                <Button size="icon" variant="ghost" className="text-red-500 hover:text-red-600" onClick={() => handleDelete(blog.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
