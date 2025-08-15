import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Settings as SettingsIcon,
  Moon,
  Sun,
  Shield,
  Bell,
  Trash2,
  Download,
  Mail,
  MessageSquare,
  Eye,
  EyeOff,
  AlertTriangle,
  Crown,
  CreditCard,
  Users,
  Database
} from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export function Settings({ onBack, isDark, onToggleDark }: SettingsProps) {
  const [notifications, setNotifications] = useState({
    email: true,
    whatsapp: true,
    push: false,
    reminders: true
  });
  
  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    expenseHistory: false,
    autoDelete: true
  });

  const [deleteConfirmModal, setDeleteConfirmModal] = useState(false);
  const [exportModal, setExportModal] = useState(false);

  const handleNotificationChange = (key: string) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePrivacyChange = (key: string) => {
    setPrivacy(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" onClick={onBack} className="mb-4 -ml-4">
          ← Back to Dashboard
        </Button>
        <h1 className="text-3xl font-bold flex items-center space-x-2">
          <SettingsIcon className="h-8 w-8" />
          <span>Settings</span>
        </h1>
        <p className="text-muted-foreground">Manage your account preferences and privacy settings</p>
      </div>

      <div className="space-y-6">
        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <Sun className="h-4 w-4" />
                <Moon className="h-4 w-4" />
              </div>
              <span>Appearance</span>
            </CardTitle>
            <CardDescription>Customize how SplitX looks and feels</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Switch between light and dark themes</p>
              </div>
              <div className="flex items-center space-x-2">
                <Sun className="h-4 w-4" />
                <Switch checked={isDark} onCheckedChange={onToggleDark} />
                <Moon className="h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="h-5 w-5" />
              <span>Notifications</span>
            </CardTitle>
            <CardDescription>Control when and how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label className="text-base">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive updates via email</p>
                </div>
              </div>
              <Switch 
                checked={notifications.email} 
                onCheckedChange={() => handleNotificationChange('email')} 
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label className="text-base">WhatsApp Reminders</Label>
                  <p className="text-sm text-muted-foreground">Get payment reminders on WhatsApp</p>
                </div>
              </div>
              <Switch 
                checked={notifications.whatsapp} 
                onCheckedChange={() => handleNotificationChange('whatsapp')} 
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bell className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label className="text-base">Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">Browser notifications for new activity</p>
                </div>
              </div>
              <Switch 
                checked={notifications.push} 
                onCheckedChange={() => handleNotificationChange('push')} 
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Smart Reminders</Label>
                <p className="text-sm text-muted-foreground">Automatic payment reminders</p>
              </div>
              <Switch 
                checked={notifications.reminders} 
                onCheckedChange={() => handleNotificationChange('reminders')} 
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Privacy & Security</span>
            </CardTitle>
            <CardDescription>Control your privacy and data settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {privacy.profileVisible ? (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                )}
                <div>
                  <Label className="text-base">Profile Visibility</Label>
                  <p className="text-sm text-muted-foreground">Make your profile visible to group members</p>
                </div>
              </div>
              <Switch 
                checked={privacy.profileVisible} 
                onCheckedChange={() => handlePrivacyChange('profileVisible')} 
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Database className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label className="text-base">Expense History Sharing</Label>
                  <p className="text-sm text-muted-foreground">Allow groups to see your expense history</p>
                </div>
              </div>
              <Switch 
                checked={privacy.expenseHistory} 
                onCheckedChange={() => handlePrivacyChange('expenseHistory')} 
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Trash2 className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label className="text-base">Auto-Delete Old Data</Label>
                  <p className="text-sm text-muted-foreground">Automatically delete settled expenses after 1 year</p>
                </div>
              </div>
              <Switch 
                checked={privacy.autoDelete} 
                onCheckedChange={() => handlePrivacyChange('autoDelete')} 
              />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label className="text-base">Data Retention</Label>
              <Select defaultValue="1year">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select retention period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6months">6 months</SelectItem>
                  <SelectItem value="1year">1 year</SelectItem>
                  <SelectItem value="2years">2 years</SelectItem>
                  <SelectItem value="never">Never delete</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                How long to keep your expense data after settlement
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Account Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Account</span>
            </CardTitle>
            <CardDescription>Manage your account and subscription</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <div className="flex items-center space-x-2">
                  <Label className="text-base">Current Plan</Label>
                  <Badge className="bg-gradient-to-r from-primary to-accent text-white">
                    Free Forever
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">Unlimited groups and expenses</p>
              </div>
              <Button variant="outline" size="sm">
                <Crown className="h-3 w-3 mr-1" />
                Upgrade
              </Button>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" onClick={() => setExportModal(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              
              <Button 
                variant="outline" 
                className="text-destructive hover:text-destructive"
                onClick={() => setDeleteConfirmModal(true)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* App Information */}
        <Card>
          <CardHeader>
            <CardTitle>About SplitX</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Version</span>
              <span>1.0.0 Beta</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last Updated</span>
              <span>January 15, 2025</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Support</span>
              <Button variant="link" className="p-0 h-auto">
                Contact Us
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Export Data Modal */}
      <Dialog open={exportModal} onOpenChange={setExportModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Download className="h-5 w-5" />
              <span>Export Your Data</span>
            </DialogTitle>
            <DialogDescription>
              Download all your expense data in CSV format
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="font-medium mb-2">What's included:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• All your expense records</li>
                <li>• Group information and members</li>
                <li>• Settlement history</li>
                <li>• Payment details</li>
              </ul>
            </div>
            
            <p className="text-sm text-muted-foreground">
              The export will be sent to your email address within 24 hours.
            </p>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setExportModal(false)}>
              Cancel
            </Button>
            <Button>
              Request Export
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Account Modal */}
      <Dialog open={deleteConfirmModal} onOpenChange={setDeleteConfirmModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              <span>Delete Account</span>
            </DialogTitle>
            <DialogDescription>
              This action cannot be undone. All your data will be permanently deleted.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <h4 className="font-medium text-destructive mb-2">This will permanently delete:</h4>
              <ul className="text-sm text-destructive/80 space-y-1">
                <li>• Your account and profile</li>
                <li>• All expense records</li>
                <li>• Group memberships</li>
                <li>• Settlement history</li>
              </ul>
            </div>
            
            <p className="text-sm text-muted-foreground">
              Make sure to export your data before deletion if you want to keep records.
            </p>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmModal(false)}>
              Cancel
            </Button>
            <Button variant="destructive">
              Delete Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}