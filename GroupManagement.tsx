import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarContent, AvatarFallback } from './ui/avatar';
import { 
  Users, 
  Plus, 
  Share2, 
  Copy, 
  UserPlus,
  Settings,
  Crown,
  Calendar,
  DollarSign,
  QrCode
} from 'lucide-react';

interface GroupManagementProps {
  onBack: () => void;
}

export function GroupManagement({ onBack }: GroupManagementProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  
  // Form states
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [joinCode, setJoinCode] = useState('');

  const groups = [
    {
      id: 'trip-goa',
      name: 'Goa Trip 2024',
      description: 'Beach vacation with college friends',
      members: [
        { id: 1, name: 'You', avatar: 'YO', isAdmin: true },
        { id: 2, name: 'Raj Patel', avatar: 'RP', isAdmin: false },
        { id: 3, name: 'Priya Sharma', avatar: 'PS', isAdmin: false },
        { id: 4, name: 'Ankit Kumar', avatar: 'AK', isAdmin: false }
      ],
      totalExpenses: 15000,
      createdAt: '2024-01-10',
      inviteCode: 'GOA2024X',
      status: 'active'
    },
    {
      id: 'roommates',
      name: 'Apartment Roommates',
      description: 'Monthly apartment expenses',
      members: [
        { id: 1, name: 'You', avatar: 'YO', isAdmin: true },
        { id: 5, name: 'Shyam Singh', avatar: 'SS', isAdmin: false },
        { id: 6, name: 'Rita Das', avatar: 'RD', isAdmin: false }
      ],
      totalExpenses: 12000,
      createdAt: '2023-12-01',
      inviteCode: 'ROOM123',
      status: 'active'
    },
    {
      id: 'office-lunch',
      name: 'Office Lunch Group',
      description: 'Daily lunch orders and team meals',
      members: [
        { id: 7, name: 'Dev Gupta', avatar: 'DG', isAdmin: true },
        { id: 1, name: 'You', avatar: 'YO', isAdmin: false },
        { id: 8, name: 'Neha Jain', avatar: 'NJ', isAdmin: false },
        { id: 9, name: 'Amit Shah', avatar: 'AS', isAdmin: false }
      ],
      totalExpenses: 8500,
      createdAt: '2024-01-01',
      inviteCode: 'LUNCH24',
      status: 'active'
    }
  ];

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle group creation logic here
    console.log('Creating group:', { groupName, groupDescription });
    setIsCreateModalOpen(false);
    setGroupName('');
    setGroupDescription('');
  };

  const handleJoinGroup = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle join group logic here
    console.log('Joining group with code:', joinCode);
    setIsJoinModalOpen(false);
    setJoinCode('');
  };

  const copyInviteCode = (code: string) => {
    navigator.clipboard.writeText(code);
    // You could add a toast notification here
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <div>
          <Button variant="ghost" onClick={onBack} className="mb-4 -ml-4">
            ← Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Group Management</h1>
          <p className="text-muted-foreground">Create, join, and manage your expense groups</p>
        </div>
        <div className="flex space-x-2">
          <Button onClick={() => setIsCreateModalOpen(true)} className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            <Plus className="h-4 w-4 mr-2" />
            Create Group
          </Button>
          <Button variant="outline" onClick={() => setIsJoinModalOpen(true)}>
            <UserPlus className="h-4 w-4 mr-2" />
            Join Group
          </Button>
        </div>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <Card key={group.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <span>{group.name}</span>
                    {group.members.find(m => m.name === 'You')?.isAdmin && (
                      <Crown className="h-4 w-4 text-warning" />
                    )}
                  </CardTitle>
                  <CardDescription>{group.description}</CardDescription>
                </div>
                <Badge variant={group.status === 'active' ? 'default' : 'secondary'}>
                  {group.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Members */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Members</span>
                  <span className="text-xs text-muted-foreground">{group.members.length} people</span>
                </div>
                <div className="flex -space-x-2">
                  {group.members.slice(0, 4).map((member) => (
                    <Avatar key={member.id} className="border-2 border-background">
                      <AvatarFallback className="text-xs">{member.avatar}</AvatarFallback>
                    </Avatar>
                  ))}
                  {group.members.length > 4 && (
                    <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">+{group.members.length - 4}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Total Expenses</p>
                  <p className="font-semibold">₹{group.totalExpenses.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Created</p>
                  <p className="font-semibold">{new Date(group.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => setIsInviteModalOpen(true)}
                >
                  <Share2 className="h-3 w-3 mr-1" />
                  Invite
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Create New Group Card */}
        <Card className="border-dashed border-2 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors" onClick={() => setIsCreateModalOpen(true)}>
          <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px] space-y-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
              <Plus className="h-6 w-6 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="font-semibold mb-1">Create New Group</h3>
              <p className="text-sm text-muted-foreground">Start splitting expenses with friends</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Group Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Create New Group</span>
            </DialogTitle>
            <DialogDescription>
              Create a group to start splitting expenses with friends, roommates, or colleagues.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateGroup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="group-name">Group Name</Label>
              <Input
                id="group-name"
                placeholder="e.g., Weekend Trip to Goa"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="group-description">Description (Optional)</Label>
              <Input
                id="group-description"
                placeholder="Brief description of the group"
                value={groupDescription}
                onChange={(e) => setGroupDescription(e.target.value)}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                Create Group
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Join Group Modal */}
      <Dialog open={isJoinModalOpen} onOpenChange={setIsJoinModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <UserPlus className="h-5 w-5" />
              <span>Join a Group</span>
            </DialogTitle>
            <DialogDescription>
              Enter the invitation code shared by your group admin.
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="code" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="code">Invite Code</TabsTrigger>
              <TabsTrigger value="qr">QR Code</TabsTrigger>
            </TabsList>

            <TabsContent value="code" className="space-y-4">
              <form onSubmit={handleJoinGroup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="join-code">Group Invitation Code</Label>
                  <Input
                    id="join-code"
                    placeholder="e.g., GOA2024X"
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    required
                  />
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsJoinModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                    Join Group
                  </Button>
                </DialogFooter>
              </form>
            </TabsContent>

            <TabsContent value="qr" className="space-y-4">
              <div className="text-center py-8">
                <QrCode className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">QR Code scanner coming soon!</p>
                <p className="text-sm text-muted-foreground mt-2">Use the invite code for now</p>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Invite Modal */}
      <Dialog open={isInviteModalOpen} onOpenChange={setIsInviteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Share2 className="h-5 w-5" />
              <span>Invite Members</span>
            </DialogTitle>
            <DialogDescription>
              Share this code with friends to invite them to your group.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 text-center">
              <p className="text-sm text-muted-foreground mb-2">Group Invitation Code</p>
              <p className="text-2xl font-mono font-bold tracking-wider">GOA2024X</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={() => copyInviteCode('GOA2024X')}
              >
                <Copy className="h-3 w-3 mr-1" />
                Copy Code
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              <p>Or share this link:</p>
              <div className="bg-muted/50 rounded p-2 mt-2 break-all">
                https://splitx.app/join/GOA2024X
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => setIsInviteModalOpen(false)}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}