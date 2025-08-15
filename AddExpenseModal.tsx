import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { format } from 'date-fns';
import { 
  Calculator, 
  Calendar as CalendarIcon,
  Users,
  Receipt,
  DollarSign,
  Camera,
  Utensils,
  Car,
  Home,
  Gamepad2
} from 'lucide-react';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (expense: any) => void;
}

export function AddExpenseModal({ isOpen, onClose, onSubmit }: AddExpenseModalProps) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [splitType, setSplitType] = useState('equal');

  const categories = [
    { id: 'food', name: 'Food & Drinks', icon: Utensils, color: 'bg-orange-100 text-orange-700' },
    { id: 'transport', name: 'Transport', icon: Car, color: 'bg-blue-100 text-blue-700' },
    { id: 'accommodation', name: 'Accommodation', icon: Home, color: 'bg-green-100 text-green-700' },
    { id: 'entertainment', name: 'Entertainment', icon: Gamepad2, color: 'bg-purple-100 text-purple-700' },
    { id: 'other', name: 'Other', icon: Receipt, color: 'bg-gray-100 text-gray-700' }
  ];

  const groups = [
    { id: 'trip-goa', name: 'Goa Trip 2024', members: ['You', 'Raj', 'Priya', 'Ankit'] },
    { id: 'roommates', name: 'Apartment Roommates', members: ['You', 'Shyam', 'Rita'] },
    { id: 'office-lunch', name: 'Office Lunch Group', members: ['You', 'Dev', 'Neha', 'Amit', 'Sara', 'Kiran'] }
  ];

  const currentGroup = groups.find(g => g.id === selectedGroup);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const expense = {
      amount: parseFloat(amount),
      description,
      category,
      date: date?.toISOString(),
      group: selectedGroup,
      members: selectedMembers,
      splitType,
      paidBy: 'You'
    };

    onSubmit(expense);
    
    // Reset form
    setAmount('');
    setDescription('');
    setCategory('');
    setDate(new Date());
    setSelectedGroup('');
    setSelectedMembers([]);
    setSplitType('equal');
    
    onClose();
  };

  const toggleMember = (member: string) => {
    setSelectedMembers(prev => 
      prev.includes(member) 
        ? prev.filter(m => m !== member)
        : [...prev, member]
    );
  };

  const calculateSplit = () => {
    if (!amount || selectedMembers.length === 0) return 0;
    return (parseFloat(amount) / selectedMembers.length).toFixed(2);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Receipt className="h-5 w-5" />
            <span>Add New Expense</span>
          </DialogTitle>
          <DialogDescription>
            Split an expense among your group members
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (₹)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-9"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`w-full justify-start text-left font-normal ${
                      !date && "text-muted-foreground"
                    }`}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="What was this expense for?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              required
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label>Category</Label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Button
                    key={cat.id}
                    type="button"
                    variant={category === cat.id ? "default" : "outline"}
                    className={`h-auto p-3 flex flex-col items-center space-y-1 ${
                      category === cat.id ? '' : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setCategory(cat.id)}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-xs">{cat.name}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Group Selection */}
          <div className="space-y-2">
            <Label htmlFor="group">Select Group</Label>
            <Select value={selectedGroup} onValueChange={setSelectedGroup}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a group" />
              </SelectTrigger>
              <SelectContent>
                {groups.map((group) => (
                  <SelectItem key={group.id} value={group.id}>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{group.name}</span>
                      <Badge variant="outline">{group.members.length} members</Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Member Selection */}
          {currentGroup && (
            <div className="space-y-2">
              <Label>Split among members</Label>
              <div className="grid grid-cols-2 gap-2">
                {currentGroup.members.map((member) => (
                  <div key={member} className="flex items-center space-x-2">
                    <Checkbox
                      id={member}
                      checked={selectedMembers.includes(member)}
                      onCheckedChange={() => toggleMember(member)}
                    />
                    <Label htmlFor={member} className="flex-1 cursor-pointer">
                      {member}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Split Preview */}
          {amount && selectedMembers.length > 0 && (
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Split Preview</span>
                <Badge className="bg-gradient-to-r from-primary to-accent text-white">
                  <Calculator className="h-3 w-3 mr-1" />
                  ₹{calculateSplit()} per person
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {selectedMembers.map((member) => (
                  <div key={member} className="flex justify-between">
                    <span>{member}:</span>
                    <span>₹{calculateSplit()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <DialogFooter className="flex space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={!amount || !description || !category || !selectedGroup || selectedMembers.length === 0}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
            >
              Add Expense
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}