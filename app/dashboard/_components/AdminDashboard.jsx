'use client';

import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import api from '@/lib/axios';
import { toast } from "sonner"; // UPDATED IMPORT

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const userSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(['Agent', 'Assigner', 'Installer', 'Reviewer', 'Admin']),
});

function CreateUserForm({ onUserCreated }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm({
        resolver: zodResolver(userSchema),
    });
    
    // Have to use setValue for the shadcn Select component with react-hook-form
    const handleRoleChange = (value) => {
        setValue('role', value, { shouldValidate: true });
    };

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            await api.post('/auth/register', data);
            toast.success("User Created", { description: `User "${data.username}" created.` });
            onUserCreated();
            reset();
        } catch (error) {
            toast.error("Creation Failed", { description: error.response?.data?.message });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div><Label>Username</Label><Input {...register('username')} />{errors.username && <p className="text-sm text-red-500 mt-1">{errors.username.message}</p>}</div>
            <div><Label>Password</Label><Input type="password" {...register('password')} />{errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}</div>
            <div><Label>Role</Label>
                <Select onValueChange={handleRoleChange}>
                    <SelectTrigger><SelectValue placeholder="Select a role" /></SelectTrigger>
                    <SelectContent>
                        {['Agent', 'Assigner', 'Installer', 'Reviewer', 'Admin'].map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                    </SelectContent>
                </Select>
                {errors.role && <p className="text-sm text-red-500 mt-1">{errors.role.message}</p>}
            </div>
            <div className="flex justify-end"><Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating...' : 'Create User'}</Button></div>
        </form>
    );
}


export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [userRes, reqRes] = await Promise.all([api.get('/users'), api.get('/requests')]);
      setUsers(userRes.data.data);
      setRequests(reqRes.data.data);
    } catch (error) {
      toast.error("Failed to fetch admin data", { description: "Please ensure the backend is running and you are logged in."})
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (isLoading) return <p>Loading Admin Dashboard...</p>;

  return (
    <div className="space-y-8">
      {/* User Management Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>User Management</CardTitle>
            <CardDescription>Create new users and assign roles.</CardDescription>
          </div>
          <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
            <DialogTrigger asChild><Button>Create New User</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create New User</DialogTitle></DialogHeader>
              <CreateUserForm onUserCreated={() => { fetchData(); setIsUserDialogOpen(false); }} />
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>Username</TableHead><TableHead>Role</TableHead><TableHead>Created At</TableHead></TableRow></TableHeader>
            <TableBody>
              {users.map(user => (
                <TableRow key={user._id}>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>{format(new Date(user.createdAt), 'PP')}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* All Requests Card */}
      <Card>
        <CardHeader>
          <CardTitle>All System Requests</CardTitle>
          <CardDescription>A complete overview of all requests in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>Title</TableHead><TableHead>Status</TableHead><TableHead>Created By</TableHead><TableHead>Assigned To</TableHead></TableRow></TableHeader>
            <TableBody>
              {requests.map(req => (
                <TableRow key={req._id}>
                  <TableCell>{req.title}</TableCell>
                  <TableCell>{req.status}</TableCell>
                  <TableCell>{req.createdBy?.username || 'N/A'}</TableCell>
                  <TableCell>{req.assignedTo?.username || 'N/A'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}