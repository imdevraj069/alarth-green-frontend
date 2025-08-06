'use client';

import { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import api from '@/lib/axios';
import { toast } from "sonner"; // UPDATED IMPORT
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function ReviewerDashboard() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRequests = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/requests');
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

  return (
    <Card>
      <CardHeader>
        <CardTitle>All System Requests</CardTitle>
        <CardDescription>A read-only overview of all solar requests in the system.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? <p>Loading requests...</p> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Last Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request._id}>
                  <TableCell className="font-medium">{request.title}</TableCell>
                  <TableCell>{request.status}</TableCell>
                  <TableCell>{request.createdBy?.username || 'N/A'}</TableCell>
                  <TableCell>{request.assignedTo?.username || 'N/A'}</TableCell>
                  <TableCell>{format(new Date(request.updatedAt), 'PPp')}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}