'use client';

import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import api from '@/lib/axios';
import { toast } from "sonner"; // Import toast from sonner at the top

// Import shadcn/ui components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// Define the validation schema for the new request form
const requestSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters long'),
  description: z.string().min(10, 'Description must be at least 10 characters long'),
});

// A separate component for the creation form inside the dialog
function CreateRequestForm({ onFormSubmit, closeDialog }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(requestSchema),
    });

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            await api.post('/requests/create', data);
            toast.success("Request Created",{
                description: "New solar request has been created.",
            });
            onFormSubmit(); // This will trigger a re-fetch in the parent component
            reset(); // Clear the form fields
            closeDialog(); // Close the dialog
        } catch (error) {
            toast.error("Creation Failed", {
                description: error.response?.data?.message || "Failed to create request.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };
    
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <Label htmlFor="title">Request Title</Label>
                <Input id="title" {...register('title')} placeholder="e.g., 20kW Rooftop System" />
                {errors.title && <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>}
            </div>
            <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" {...register('description')} placeholder="Provide details about the client's needs, location, etc." />
                {errors.description && <p className="text-sm text-red-500 mt-1">{errors.description.message}</p>}
            </div>
            <div className="flex justify-end">
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Request'}
                </Button>
            </div>
        </form>
    );
}


export default function AgentDashboard() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  // REMOVED: const { toast } = useToast();

  // Function to fetch the agent's requests from the backend
  const fetchRequests = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/requests/me');
      setRequests(response.data.data);
    } catch (error) {
      // UPDATED to use sonner toast
      toast.error("Failed to fetch requests", {
        description: "There was an error loading your requests. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  }, []); // REMOVED toast from dependency array as it's a stable import

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>My Created Requests</CardTitle>
                <CardDescription>
                    You can view and track all the leads you have created here.
                </CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button>Create New Request</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Create New Solar Request</DialogTitle>
                    </DialogHeader>
                    <CreateRequestForm onFormSubmit={fetchRequests} closeDialog={() => setIsDialogOpen(false)} />
                </DialogContent>
            </Dialog>
        </CardHeader>
        <CardContent>
            {isLoading ? (
                <p>Loading your requests...</p>
            ) : requests.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-gray-500">You haven't created any requests yet.</p>
                    <p className="text-gray-500">Click the "Create New Request" button to add your first lead.</p>
                </div>
            ) : (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Assigned To</TableHead>
                            <TableHead>Created On</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {requests.map((request) => (
                            <TableRow key={request._id}>
                                <TableCell className="font-medium">{request.title}</TableCell>
                                <TableCell>{request.status}</TableCell>
                                <TableCell>
                                    {request.assignedTo ? request.assignedTo.username : 'N/A'}
                                </TableCell>
                                <TableCell>
                                    {format(new Date(request.createdAt), 'PP')}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </CardContent>
      </Card>
    </div>
  );
}