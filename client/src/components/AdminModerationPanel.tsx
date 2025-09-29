import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, Eye, Check, X, AlertTriangle, Clock, User } from "lucide-react";
import TreeStatusBadge from "./TreeStatusBadge";

interface PhotoSubmission {
  id: string;
  userId: string;
  username: string;
  submittedAt: Date;
  location: string;
  aiSpecies: string;
  aiConfidence: number;
  aiStatus: "healthy" | "warning" | "danger";
  moderationStatus: "pending" | "approved" | "rejected" | "needs_review";
  imageUrl: string;
  notes?: string;
}

const mockSubmissions: PhotoSubmission[] = [
  {
    id: "1",
    userId: "user1",
    username: "jane_doe",
    submittedAt: new Date(2024, 2, 20, 14, 30),
    location: "Central Park, Manhattan",
    aiSpecies: "Red Oak",
    aiConfidence: 94,
    aiStatus: "healthy",
    moderationStatus: "pending",
    imageUrl: "/api/placeholder/150/150",
  },
  {
    id: "2", 
    userId: "user2",
    username: "john_smith",
    submittedAt: new Date(2024, 2, 20, 13, 15),
    location: "Brooklyn Bridge Park",
    aiSpecies: "Norway Maple",
    aiConfidence: 87,
    aiStatus: "warning",
    moderationStatus: "needs_review",
    imageUrl: "/api/placeholder/150/150",
    notes: "Unusual leaf coloration - needs expert review"
  },
  {
    id: "3",
    userId: "user3", 
    username: "eco_volunteer",
    submittedAt: new Date(2024, 2, 20, 12, 45),
    location: "High Line Park",
    aiSpecies: "London Plane",
    aiConfidence: 76,
    aiStatus: "danger",
    moderationStatus: "approved",
    imageUrl: "/api/placeholder/150/150",
  }
]; //todo: remove mock functionality

export default function AdminModerationPanel() {
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState<PhotoSubmission | null>(null);
  const [submissions, setSubmissions] = useState(mockSubmissions);

  const filteredSubmissions = submissions.filter(sub => {
    const matchesSearch = sub.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sub.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sub.aiSpecies.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || sub.moderationStatus === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const handleModerate = (id: string, status: "approved" | "rejected") => {
    setSubmissions(prev => prev.map(sub => 
      sub.id === id ? { ...sub, moderationStatus: status } : sub
    ));
    setSelectedSubmission(null);
    console.log(`Submission ${id} ${status}`);
  };

  const handleViewDetails = (submission: PhotoSubmission) => {
    setSelectedSubmission(submission);
  };

  const statusConfig = {
    pending: { color: "bg-yellow-100 text-yellow-700", icon: Clock },
    approved: { color: "bg-green-100 text-green-700", icon: Check },
    rejected: { color: "bg-red-100 text-red-700", icon: X },
    needs_review: { color: "bg-orange-100 text-orange-700", icon: AlertTriangle },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-moderation-title">Photo Moderation</h1>
          <p className="text-muted-foreground">Review and approve community tree submissions</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
            {submissions.filter(s => s.moderationStatus === 'pending').length} Pending
          </Badge>
          <Badge variant="outline" className="bg-orange-50 text-orange-700">
            {submissions.filter(s => s.moderationStatus === 'needs_review').length} Need Review
          </Badge>
        </div>
      </div>

      {/* Filters and Controls */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by user, location, or species..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-submissions"
            />
          </div>
          
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48" data-testid="select-filter-status">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Submissions</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="needs_review">Needs Review</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "table" | "cards")}>
            <TabsList>
              <TabsTrigger value="table" data-testid="tab-table-view">Table</TabsTrigger>
              <TabsTrigger value="cards" data-testid="tab-card-view">Cards</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </Card>

      {/* Content */}
      {viewMode === "table" ? (
        <Card className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Photo</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>AI Analysis</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubmissions.map((submission) => {
                const statusInfo = statusConfig[submission.moderationStatus];
                const StatusIcon = statusInfo.icon;
                
                return (
                  <TableRow key={submission.id} data-testid={`row-submission-${submission.id}`}>
                    <TableCell>
                      <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center">
                        <img 
                          src={submission.imageUrl} 
                          alt="Tree"
                          className="w-full h-full object-cover rounded-md"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjFGNUY5Ii8+CjxwYXRoIGQ9Ik0yMCAyNUMxOC44OTU0IDI1IDE4IDI0LjEwNDYgMTggMjNDMTggMjEuODk1NCAxOC44OTU0IDIxIDIwIDIxQzIxLjEwNDYgMjEgMjIgMjEuODk1NCAyMiAyM0MyMiAyNC4xMDQ2IDIxLjEwNDYgMjUgMjAgMjVaIiBmaWxsPSIjNjM2Njg3Ii8+CjxwYXRoIGQ9Ik0xNC41IDE5QzEzLjk0NzcgMTkgMTMuNSAxOC41NTIzIDEzLjUgMThDMTMuNSAxNy40NDc3IDEzLjk0NzcgMTcgMTQuNSAxN0MxNS4wNTIzIDE3IDE1LjUgMTcuNDQ3NyAxNS41IDE4QzE1LjUgMTguNTUyMyAxNS4wNTIzIDE5IDE0LjUgMTlaIiBmaWxsPSIjNjM2Njg3Ii8+Cjwvc3ZnPgo=";
                          }}
                        />
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{submission.username}</span>
                      </div>
                    </TableCell>
                    
                    <TableCell className="max-w-40">
                      <span className="text-sm">{submission.location}</span>
                    </TableCell>
                    
                    <TableCell>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{submission.aiSpecies}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            {submission.aiConfidence}% confident
                          </span>
                          <TreeStatusBadge status={submission.aiStatus} />
                        </div>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <Badge className={statusInfo.color}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {submission.moderationStatus.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    
                    <TableCell>
                      <div className="text-sm">
                        <p>{submission.submittedAt.toLocaleDateString()}</p>
                        <p className="text-muted-foreground text-xs">
                          {submission.submittedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleViewDetails(submission)}
                          data-testid={`button-view-${submission.id}`}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        
                        {submission.moderationStatus === 'pending' || submission.moderationStatus === 'needs_review' ? (
                          <>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                              onClick={() => handleModerate(submission.id, 'approved')}
                              data-testid={`button-approve-${submission.id}`}
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => handleModerate(submission.id, 'rejected')}
                              data-testid={`button-reject-${submission.id}`}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </>
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSubmissions.map((submission) => {
            const statusInfo = statusConfig[submission.moderationStatus];
            const StatusIcon = statusInfo.icon;
            
            return (
              <Card key={submission.id} className="p-4 hover-elevate" data-testid={`card-submission-${submission.id}`}>
                <div className="aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                  <img 
                    src={submission.imageUrl}
                    alt="Tree submission"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjFGNUY5Ii8+CjxwYXRoIGQ9Ik0xMDAgMTI1QzkyLjI2ODUgMTI1IDg2IDExOC43MzIgODYgMTExQzg2IDEwMy4yNjggOTIuMjY4NSA5NyAxMDAgOTdDMTA3LjczMiA5NyAxMTQgMTAzLjI2OCAxMTQgMTExQzExNCAxMTguNzMyIDEwNy43MzIgMTI1IDEwMCAxMjVaIiBmaWxsPSIjNjM2Njg3Ii8+CjxwYXRoIGQ9Ik03MiA5NEM2OC42ODYzIDk0IDY2IDkxLjMxMzcgNjYgODhDNjYgODQuNjg2MyA2OC42ODYzIDgyIDcyIDgyQzc1LjMxMzcgODIgNzggODQuNjg2MyA3OCA4OEM3OCA5MS4zMTM3IDc1LjMxMzcgOTQgNzIgOTRaIiBmaWxsPSIjNjM2Njg3Ii8+Cjwvc3ZnPgo=";
                    }}
                  />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm">{submission.aiSpecies}</p>
                      <p className="text-xs text-muted-foreground">{submission.aiConfidence}% confident</p>
                    </div>
                    <TreeStatusBadge status={submission.aiStatus} />
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium">{submission.username}</p>
                    <p className="text-xs text-muted-foreground">{submission.location}</p>
                  </div>
                  
                  <Badge className={statusInfo.color}>
                    <StatusIcon className="w-3 h-3 mr-1" />
                    {submission.moderationStatus.replace('_', ' ')}
                  </Badge>
                  
                  {submission.notes && (
                    <p className="text-xs text-muted-foreground bg-yellow-50 p-2 rounded">
                      {submission.notes}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-muted-foreground">
                      {submission.submittedAt.toLocaleDateString()}
                    </span>
                    
                    <div className="flex items-center gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleViewDetails(submission)}
                        data-testid={`button-view-card-${submission.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      
                      {(submission.moderationStatus === 'pending' || submission.moderationStatus === 'needs_review') && (
                        <>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-green-600 hover:bg-green-50"
                            onClick={() => handleModerate(submission.id, 'approved')}
                            data-testid={`button-approve-card-${submission.id}`}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-600 hover:bg-red-50"
                            onClick={() => handleModerate(submission.id, 'rejected')}
                            data-testid={`button-reject-card-${submission.id}`}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl" data-testid="dialog-submission-details">
          <DialogHeader>
            <DialogTitle>Submission Details</DialogTitle>
          </DialogHeader>
          
          {selectedSubmission && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Image */}
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  <img 
                    src={selectedSubmission.imageUrl}
                    alt="Tree submission"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Details */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Submitted by</label>
                    <p className="font-medium">{selectedSubmission.username}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Location</label>
                    <p>{selectedSubmission.location}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">AI Analysis</label>
                    <div className="space-y-2">
                      <p className="font-medium">{selectedSubmission.aiSpecies}</p>
                      <p className="text-sm text-muted-foreground">
                        Confidence: {selectedSubmission.aiConfidence}%
                      </p>
                      <TreeStatusBadge status={selectedSubmission.aiStatus} />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Submitted</label>
                    <p>{selectedSubmission.submittedAt.toLocaleString()}</p>
                  </div>
                  
                  {selectedSubmission.notes && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Notes</label>
                      <p className="text-sm">{selectedSubmission.notes}</p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Actions */}
              {(selectedSubmission.moderationStatus === 'pending' || selectedSubmission.moderationStatus === 'needs_review') && (
                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => handleModerate(selectedSubmission.id, 'rejected')}
                    data-testid="button-modal-reject"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button
                    onClick={() => handleModerate(selectedSubmission.id, 'approved')}
                    data-testid="button-modal-approve"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}