'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/axios';
import { toast } from "sonner"; // UPDATED IMPORT
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from '@/components/ui/label';

function AssignDialog({ requestId, installers, onAssigned }) {
  const [selectedInstaller, setSelectedInstaller] = useState(null);
  const [isAssigning, setIsAssigning] = useState(false);

  const handleAssign = async () => {
    if (!selectedInstaller) {
      toast.error("Please select an installer.");
      return;
    }
    setIsAssigning(true);
    try {
      await api.patch(`/requests/${requestId}/assign`, { installerId: selectedInstaller });
      toast.success("Request has been assigned.");
      onAssigned(); // This will close the dialog and refresh the list
    } catch (error) {
      toast.error("Assignment Failed", { description: error.response?.data?.message });
    } finally {
      setIsAssigning(false);
    }
  };

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Assign Request to an Installer</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 py-4">
        <Label>Select Installer</Label>
        <Select onValueChange={setSelectedInstaller}>
          <SelectTrigger>
            <SelectValue placeholder="Choose an installer..." />
          </SelectTrigger>
          <SelectContent>
            {installers.map(installer => (
              <SelectItem key={installer._id} value={installer._id}>{installer.username}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex justify-end">
        <Button onClick={handleAssign} disabled={isAssigning}>
          {isAssigning ? "Assigning..." : "Assign"}
        </Button>
      </div>
    </DialogContent>
  );
}

export default function AssignerDashboard() {
  const [requests, setRequests] = useState([]);
  const [installers, setInstallers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [reqResponse, instResponse] = await Promise.all([
        api.get('/requests'),
        api.get('/users?role=Installer')
      ]);
      setRequests(reqResponse.data.data);
      setInstallers(instResponse.data.data);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request Assignment</CardTitle>
        <CardDescription>View all requests and assign them to available installers.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? <p>Loading data...</p> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request._id}>
                  <TableCell className="font-medium">{request.title}</TableCell>
                  <TableCell>{request.status}</TableCell>
                  <TableCell>{request.createdBy?.username || 'N/A'}</TableCell>
                  <TableCell>{request.assignedTo?.username || 'Not Assigned'}</TableCell>
                  <TableCell className="text-right">
                    {request.status === 'Not Assigned' && (
                       <Dialog onOpenChange={ (isOpen) => !isOpen && fetchData() }>
                        <DialogTrigger asChild>
                          <Button size="sm">Assign</Button>
                        </DialogTrigger>
                        <AssignDialog requestId={request._id} installers={installers} onAssigned={() => document.querySelector('[data-state="open"]')?.click() } />
                      </Dialog>
                    )}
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