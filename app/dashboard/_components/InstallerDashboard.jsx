'use client';

import { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import api from '@/lib/axios';
import { toast } from "sonner"; // UPDATED IMPORT
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';

export default function InstallerDashboard() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRequests = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/requests/me');
      setRequests(response.data.data);
    } catch (error) {
      toast.error("Failed to fetch requests");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.patch(`/requests/${id}/status`, { status });
      toast.success("Status Updated", { description: `Request status updated to "${status}".` });
      fetchRequests(); // Re-fetch to show updated data
    } catch (error) {
      toast.error("Update Failed", { description: error.response?.data?.message });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Assigned Jobs</CardTitle>
        <CardDescription>View and update the status of your assigned solar installation jobs.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? <p>Loading jobs...</p> : requests.length === 0 ? (
          <p className="text-center text-gray-500 py-8">You have no assigned jobs.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created On</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request._id}>
                  <TableCell className="font-medium">{request.title}</TableCell>
                  <TableCell>{request.createdBy?.username || 'N/A'}</TableCell>
                  <TableCell>{request.status}</TableCell>
                  <TableCell>{format(new Date(request.createdAt), 'PP')}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleStatusUpdate(request._id, 'In Progress')}>
                          Set to "In Progress"
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate(request._id, 'Completed')}>
                          Set to "Completed"
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}