import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { API_BASE_URL, authHeaders } from "@/lib/api";

interface Contact {
    id: number;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    attachment_path?: string;
    created_at: string;
}

export default function AdminContacts() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/admin/contacts.php`, {
                headers: authHeaders(),
            });

            if (response.status === 401) {
                toast.error("Session expired. Please login again.");
                // Clear invalid token
                localStorage.removeItem('admin_token');
                // Redirect to login (window.location is more reliable for breaking out of standard flow here without navigate hook setup though navigate is better if available)
                window.location.href = "/admin/login";
                return;
            }

            const data = await response.json();

            if (data.success) {
                setContacts(data.data);
            } else {
                toast.error("Failed to load contacts: " + data.message);
            }
        } catch (error) {
            toast.error("Error connecting to server");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-yellow-600" />
            </div>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Contact Submissions</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Info</TableHead>
                                <TableHead>Subject</TableHead>
                                <TableHead>Message</TableHead>
                                <TableHead>Attachment</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {contacts.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                                        No submissions found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                contacts.map((contact) => (
                                    <TableRow key={contact.id}>
                                        <TableCell className="whitespace-nowrap">
                                            {format(new Date(contact.created_at), "MMM d, yyyy")}
                                        </TableCell>
                                        <TableCell className="font-medium">{contact.name}</TableCell>
                                        <TableCell>
                                            <div className="flex flex-col text-sm">
                                                <span>{contact.email}</span>
                                                <span className="text-gray-500">{contact.phone}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>{contact.subject}</TableCell>
                                        <TableCell className="max-w-md truncate" title={contact.message}>
                                            {contact.message}
                                        </TableCell>
                                        <TableCell>
                                            {contact.attachment_path ? (
                                                <a
                                                    href={`${API_BASE_URL.replace('/api', '')}/${contact.attachment_path}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-primary hover:underline"
                                                >
                                                    View File
                                                </a>
                                            ) : (
                                                <span className="text-gray-400">-</span>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
