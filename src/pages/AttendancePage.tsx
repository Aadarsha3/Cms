import { useState } from "react";
import { Search, Download, Check, X, Calendar, Users, Plus, Filter } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth-context";

// todo: remove mock functionality
interface AttendanceRecord {
  id: string;
  User_Id: string;
  personName: string;
  course?: string;
  department?: string;
  date: string;
  status: "present" | "absent" | "late";
}

const mockStudentAttendance: AttendanceRecord[] = [
  { id: "1", User_Id: "STU2024001", personName: "Emily Parker", course: "CS101", date: "2025-12-15", status: "present" },
  { id: "2", User_Id: "STU2024002", personName: "James Wilson", course: "MBA501", date: "2025-12-15", status: "present" },
  { id: "3", User_Id: "STU2023015", personName: "Robert Lee", course: "ME301", date: "2025-12-15", status: "absent" },
  { id: "4", User_Id: "STU2024001", personName: "Emily Parker", course: "CS201", date: "2025-12-15", status: "late" },
  { id: "5", User_Id: "STU2024003", personName: "Sarah Brown", course: "CS101", date: "2025-12-15", status: "present" },
  { id: "6", User_Id: "STU2024004", personName: "Michael Davis", course: "CS101", date: "2025-12-15", status: "present" },
  { id: "7", User_Id: "STU2024001", personName: "Emily Parker", course: "CS101", date: "2025-12-14", status: "present" },
  { id: "8", User_Id: "STU2024002", personName: "James Wilson", course: "MBA501", date: "2025-12-14", status: "late" },
];

const mockStaffAttendance: AttendanceRecord[] = [
  { id: "s1", User_Id: "FAC001", personName: "Prof. Michael Chen", department: "Computer Science", date: "2025-12-15", status: "present" },
  { id: "s2", User_Id: "FAC002", personName: "Dr. Lisa Wang", department: "Computer Science", date: "2025-12-15", status: "present" },
  { id: "s3", User_Id: "FAC003", personName: "Prof. James Wilson", department: "Business", date: "2025-12-15", status: "late" },
  { id: "s4", User_Id: "FAC004", personName: "Dr. Robert Lee", department: "Mechanical Engineering", date: "2025-12-15", status: "present" },
  { id: "s5", User_Id: "STF001", personName: "Mary Johnson", department: "Administration", date: "2025-12-15", status: "present" },
  { id: "s6", User_Id: "STF002", personName: "Tom Adams", department: "IT Support", date: "2025-12-15", status: "absent" },
  { id: "s7", User_Id: "FAC001", personName: "Prof. Michael Chen", department: "Computer Science", date: "2025-12-14", status: "present" },
  { id: "s8", User_Id: "FAC002", personName: "Dr. Lisa Wang", department: "Computer Science", date: "2025-12-14", status: "present" },
];

interface LeaveRequest {
  id: number;
  personName: string;
  role: "Student" | "Staff";
  type: string;
  reason: string;
  startDate: string;
  endDate: string;
  status: "Pending" | "Approved" | "Rejected";
}

const mockAllLeaveRequests: LeaveRequest[] = [
  { id: 1, personName: "Emily Parker", role: "Student", type: "Sick Leave", reason: "Viral fever", startDate: "2025-12-23", endDate: "2025-12-25", status: "Pending" },
  { id: 2, personName: "James Wilson", role: "Student", type: "Casual Leave", reason: "Family event", startDate: "2025-12-28", endDate: "2025-12-29", status: "Pending" },
  { id: 3, personName: "Mark Robinson", role: "Student", type: "Medical Leave", reason: "Surgery recovery", startDate: "2026-01-05", endDate: "2026-01-15", status: "Approved" },
];

const courses = ["CS101", "CS201", "MBA501", "ME301"];
const departments = ["Computer Science", "Business", "Mechanical Engineering", "Administration", "IT Support"];

// Mock student list for adding new attendance
const mockStudentList = [
  { User_Id: "STU2024001", name: "Emily Parker", course: "CS101" },
  { User_Id: "STU2024002", name: "James Wilson", course: "MBA501" },
  { User_Id: "STU2024003", name: "Sarah Brown", course: "CS101" },
  { User_Id: "STU2024004", name: "Michael Davis", course: "CS101" },
  { User_Id: "STU2023015", name: "Robert Lee", course: "ME301" },
  { User_Id: "STU2024005", name: "Jennifer Martinez", course: "CS201" },
  { User_Id: "STU2024006", name: " David Anderson", course: "CS101" },
];

// Mock staff list for marking staff attendance
const mockStaffList = [
  { User_Id: "FAC001", name: "Prof. Michael Chen", department: "Computer Science" },
  { User_Id: "FAC002", name: "Dr. Lisa Wang", department: "Computer Science" },
  { User_Id: "FAC003", name: "Prof. James Wilson", department: "Business" },
  { User_Id: "FAC004", name: "Dr. Robert Lee", department: "Mechanical Engineering" },
  { User_Id: "STF001", name: "Mary Johnson", department: "Administration" },
  { User_Id: "STF002", name: "Tom Adams", department: "IT Support" },
];

const statusColors = {
  present: "bg-primary text-primary-foreground",
  absent: "bg-destructive text-destructive-foreground",
  late: "bg-primary text-primary-foreground",
};

export function AttendancePage() {
  const { user } = useAuth();
  const [studentRecords, setStudentRecords] = useState(mockStudentAttendance);
  const [staffRecords, setStaffRecords] = useState(mockStaffAttendance);
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("students");
  const [isMarkingAttendance, setIsMarkingAttendance] = useState(false);
  const [isMarkingStaffAttendance, setIsMarkingStaffAttendance] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [studentAttendanceMap, setStudentAttendanceMap] = useState<Record<string, "present" | "absent" | "late">>({});
  const [staffAttendanceMap, setStaffAttendanceMap] = useState<Record<string, "present" | "absent" | "late">>({});
  const [showFilters, setShowFilters] = useState(false);

  // State for full-page marking mode
  const [isInMarkingMode, setIsInMarkingMode] = useState(false);
  const [markingType, setMarkingType] = useState<"student" | "staff" | null>(null);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(mockAllLeaveRequests);
  const { toast } = useToast();

  const userRole = user?.role || "student";
  const isSuperAdmin = userRole === "super_admin";
  const isAdmin = userRole === "admin";
  const isStaff = userRole === "staff" || userRole === "teacher";
  const isStudent = userRole === "student";

  // Staff can only see their assigned courses
  const staffAssignedCourses = user?.assignedCourses || [];

  const handleAuditLeave = (id: number, status: "Approved" | "Rejected") => {
    setLeaveRequests(leaveRequests.map(req =>
      req.id === id ? { ...req, status } : req
    ));
    toast({ title: `Leave request ${status.toLowerCase()} successfully` });
  };

  const pendingLeaveRequests = leaveRequests.filter(req => req.status === "Pending");

  const getFilteredStudentRecords = () => {
    let filtered = studentRecords.filter((r) => {
      const matchesSearch =
        r.personName.toLowerCase().includes(search.toLowerCase()) ||
        r.User_Id.toLowerCase().includes(search.toLowerCase());
      const matchesCourse = courseFilter === "all" || r.course === courseFilter;
      const matchesDate = !dateFilter || r.date === dateFilter;
      return matchesSearch && matchesCourse && matchesDate;
    });

    // Staff can only see their assigned courses
    if (isStaff) {
      filtered = filtered.filter((r) => r.course && staffAssignedCourses.includes(r.course));
    }

    // Students can only see their own attendance
    if (isStudent && user) {
      filtered = filtered.filter((r) => r.personName === user.name);
    }

    return filtered;
  };

  const getFilteredStaffRecords = () => {
    return staffRecords.filter((r) => {
      const matchesSearch =
        r.personName.toLowerCase().includes(search.toLowerCase()) ||
        r.User_Id.toLowerCase().includes(search.toLowerCase());
      const matchesDepartment = departmentFilter === "all" || r.department === departmentFilter;
      const matchesDate = !dateFilter || r.date === dateFilter;
      return matchesSearch && matchesDepartment && matchesDate;
    });
  };

  const filteredStudentRecords = getFilteredStudentRecords();
  const filteredStaffRecords = getFilteredStaffRecords();

  const updateStudentStatus = (id: string, status: AttendanceRecord["status"]) => {
    setStudentRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  const updateStaffStatus = (id: string, status: AttendanceRecord["status"]) => {
    setStaffRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  const handleSave = () => {
    setIsEditing(false);
    toast({ title: "Attendance records saved" });
  };

  const handleExport = () => {
    toast({ title: "Exporting attendance data..." });
  };

  const handleMarkAttendance = () => {
    if (!selectedCourse || !attendanceDate) {
      toast({ title: "Please select course and date", variant: "destructive" });
      return;
    }

    // Navigate to full-page marking mode
    setIsMarkingAttendance(false);
    setMarkingType("student");
    setIsInMarkingMode(true);
  };

  const handleMarkStaffAttendance = () => {
    if (!selectedDepartment || !attendanceDate) {
      toast({ title: "Please select department and date", variant: "destructive" });
      return;
    }

    // Navigate to full-page marking mode
    setIsMarkingStaffAttendance(false);
    setMarkingType("staff");
    setIsInMarkingMode(true);
  };

  const handleSaveMarkedAttendance = () => {
    if (markingType === "student") {
      const newRecords: AttendanceRecord[] = Object.entries(studentAttendanceMap).map(([userId, status]) => {
        const student = mockStudentList.find(s => s.User_Id === userId);
        return {
          id: `${userId}-${attendanceDate}-${Date.now()}`,
          User_Id: userId,
          personName: student?.name || "Unknown",
          course: selectedCourse,
          date: attendanceDate,
          status,
        };
      });

      setStudentRecords(prev => [...prev, ...newRecords]);
      toast({ title: `Attendance marked for ${newRecords.length} students` });
    } else if (markingType === "staff") {
      const newRecords: AttendanceRecord[] = Object.entries(staffAttendanceMap).map(([userId, status]) => {
        const staff = mockStaffList.find(s => s.User_Id === userId);
        return {
          id: `${userId}-${attendanceDate}-${Date.now()}`,
          User_Id: userId,
          personName: staff?.name || "Unknown",
          department: staff?.department,
          date: attendanceDate,
          status,
        };
      });

      setStaffRecords(prev => [...prev, ...newRecords]);
      toast({ title: `Staff attendance marked for ${newRecords.length} members` });
    }

    // Reset and exit
    setIsInMarkingMode(false);
    setStudentAttendanceMap({});
    setStaffAttendanceMap({});
    setSelectedCourse("");
    setSelectedDepartment("");
    setMarkingType(null);
  };

  const markAllAs = (status: "present" | "absent" | "late") => {
    if (markingType === "student") {
      const allStudents = mockStudentList.filter(s => s.course === selectedCourse);
      const newMap: Record<string, "present" | "absent" | "late"> = {};
      allStudents.forEach(student => {
        newMap[student.User_Id] = status;
      });
      setStudentAttendanceMap(newMap);
    } else if (markingType === "staff") {
      const allStaff = mockStaffList.filter(s => s.department === selectedDepartment);
      const newMap: Record<string, "present" | "absent" | "late"> = {};
      allStaff.forEach(staff => {
        newMap[staff.User_Id] = status;
      });
      setStaffAttendanceMap(newMap);
    }
  };

  const toggleStudentAttendance = (userId: string, status: "present" | "absent" | "late") => {
    setStudentAttendanceMap(prev => ({
      ...prev,
      [userId]: status,
    }));
  };

  const toggleStaffAttendance = (userId: string, status: "present" | "absent" | "late") => {
    setStaffAttendanceMap(prev => ({
      ...prev,
      [userId]: status,
    }));
  };

  const currentRecords = activeTab === "students" ? filteredStudentRecords : filteredStaffRecords;
  const presentCount = currentRecords.filter((r) => r.status === "present").length;
  const absentCount = currentRecords.filter((r) => r.status === "absent").length;
  const lateCount = currentRecords.filter((r) => r.status === "late").length;

  // Determine if user can edit based on role and tab
  const canEditStudents = isStaff;
  const canEditStaff = isSuperAdmin || isAdmin;

  // Full-page attendance marking interface
  if (isInMarkingMode) {
    const listToDisplay = markingType === "student"
      ? mockStudentList.filter(s => s.course === selectedCourse)
      : mockStaffList.filter(s => s.department === selectedDepartment);

    const attendanceMap = markingType === "student" ? studentAttendanceMap : staffAttendanceMap;
    const markedCount = Object.keys(attendanceMap).length;
    const presentCount = Object.values(attendanceMap).filter(s => s === "present").length;
    const absentCount = Object.values(attendanceMap).filter(s => s === "absent").length;
    const lateCount = Object.values(attendanceMap).filter(s => s === "late").length;

    return (
      <MainLayout title="Mark Attendance">
        <div className="space-y-6">
          {/* Header */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Mark Attendance</h2>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span><strong>{markingType === "student" ? "Course:" : "Department:"}</strong> {markingType === "student" ? selectedCourse : selectedDepartment}</span>
                    <span><strong>Date:</strong> {new Date(attendanceDate).toLocaleDateString()}</span>
                    <span><strong>Total:</strong> {listToDisplay.length}</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsInMarkingMode(false);
                    setStudentAttendanceMap({});
                    setStaffAttendanceMap({});
                  }}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Marked</p>
                <p className="text-2xl font-bold">{markedCount}/{listToDisplay.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-chart-4/20 text-chart-4">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Present</p>
                  <p className="text-2xl font-bold">{presentCount}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/20 text-destructive">
                  <X className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Absent</p>
                  <p className="text-2xl font-bold">{absentCount}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Late</p>
                <p className="text-2xl font-bold">{lateCount}</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">Quick Actions:</span>
                <Button size="sm" onClick={() => markAllAs("present")} className="gap-2">
                  <Check className="h-4 w-4" />
                  Mark All Present
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Attendance Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">No.</TableHead>
                    <TableHead className="w-32">User ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead className="w-80">Mark Attendance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {listToDisplay.map((person, index) => {
                    const currentStatus = attendanceMap[person.User_Id];
                    return (
                      <TableRow key={person.User_Id}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell className="font-mono text-sm">{person.User_Id}</TableCell>
                        <TableCell className="font-medium">{person.name}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant={currentStatus === "present" ? "default" : "outline"}
                              onClick={() => {
                                const toggle = markingType === "student" ? toggleStudentAttendance : toggleStaffAttendance;
                                toggle(person.User_Id, "present");
                              }}
                              className="flex-1">
                              <Check className="h-4 w-4 mr-1" />
                              Present
                            </Button>
                            <Button
                              size="sm"
                              variant={currentStatus === "absent" ? "destructive" : "outline"}
                              onClick={() => {
                                const toggle = markingType === "student" ? toggleStudentAttendance : toggleStaffAttendance;
                                toggle(person.User_Id, "absent");
                              }}
                              className="flex-1">
                              <X className="h-4 w-4 mr-1" />
                              Absent
                            </Button>
                            <Button
                              size="sm"
                              variant={currentStatus === "late" ? "secondary" : "outline"}
                              onClick={() => {
                                const toggle = markingType === "student" ? toggleStudentAttendance : toggleStaffAttendance;
                                toggle(person.User_Id, "late");
                              }}
                              className="flex-1">
                              Late
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsInMarkingMode(false);
                setStudentAttendanceMap({});
                setStaffAttendanceMap({});
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveMarkedAttendance}
              disabled={markedCount === 0}
              size="lg"
            >
              Save Attendance ({markedCount}/{listToDisplay.length})
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Attendance Management">
      <div className="space-y-6">
        {/* Tabs for Admin */}
        {(isSuperAdmin || isAdmin) && (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="students">Student Attendance</TabsTrigger>
              <TabsTrigger value="staff">Staff/Faculty Attendance</TabsTrigger>
              <TabsTrigger value="leave">Leave Applications</TabsTrigger>
            </TabsList>
          </Tabs>
        )}

        {/* Filter and Action Bar - Hide filters for Leave tab for simplicity or adapt */}
        {activeTab !== "leave" && (
          <>
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">
                      {activeTab === "students" ? "Student Attendance Records" : "Staff Attendance Records"}
                    </h3>
                    {/* Mark New Attendance Buttons */}
                    <div className="flex gap-2">
                      {isStaff && activeTab === "students" && (
                        <Dialog open={isMarkingAttendance} onOpenChange={setIsMarkingAttendance}>
                          <DialogTrigger asChild>
                            <Button className="gap-2">
                              <Plus className="h-4 w-4" />
                              Mark New Attendance
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Select Course & Date</DialogTitle>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid gap-2">
                                <Label htmlFor="course">Course</Label>
                                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select course" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {(isStaff ? staffAssignedCourses : courses).map((c) => (
                                      <SelectItem key={c} value={c}>{c}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="attendanceDate">Date</Label>
                                <Input
                                  id="attendanceDate"
                                  type="date"
                                  value={attendanceDate}
                                  onChange={(e) => setAttendanceDate(e.target.value)}
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setIsMarkingAttendance(false)}>Cancel</Button>
                              <Button onClick={handleMarkAttendance}>Start Marking</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      )}
                      {isAdmin && activeTab === "staff" && (
                        <Dialog open={isMarkingStaffAttendance} onOpenChange={setIsMarkingStaffAttendance}>
                          <DialogTrigger asChild>
                            <Button className="gap-2">
                              <Plus className="h-4 w-4" />
                              Mark Staff Attendance
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Select Department & Date</DialogTitle>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid gap-2">
                                <Label htmlFor="department">Department</Label>
                                <Select
                                  value={isAdmin ? user?.department : selectedDepartment}
                                  onValueChange={setSelectedDepartment}
                                  disabled={isAdmin}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select department" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {departments.map((d) => (
                                      <SelectItem key={d} value={d}>{d}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="staffAttendanceDate">Date</Label>
                                <Input
                                  id="staffAttendanceDate"
                                  type="date"
                                  value={attendanceDate}
                                  onChange={(e) => setAttendanceDate(e.target.value)}
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setIsMarkingStaffAttendance(false)}>Cancel</Button>
                              <Button onClick={handleMarkStaffAttendance}>Start Marking</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  </div>

                  {/* Filters */}
                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search by name or ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9 h-11 bg-white dark:bg-zinc-950 border-[#243F76]/10 dark:border-white/10 shadow-sm"
                      />
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <Button
                        variant={showFilters ? "secondary" : "outline"}
                        size="icon"
                        onClick={() => setShowFilters(!showFilters)}
                        className={`h-11 w-11 shrink-0 ${showFilters ? 'bg-primary/10 text-primary border-primary/20' : 'border-[#243F76]/10 dark:border-white/10'}`}
                        title="Filter Options"
                        data-testid="button-toggle-filters"
                      >
                        <Filter className="h-5 w-5" />
                      </Button>

                      <Button variant="outline" onClick={handleExport} className="h-11 px-4 gap-2 border-[#243F76]/10 dark:border-white/10">
                        <Download className="h-4 w-4" />
                        <span className="hidden lg:inline">Export</span>
                      </Button>

                      {((canEditStudents && activeTab === "students") || (canEditStaff && activeTab === "staff")) && (
                        <Button
                          variant={isEditing ? "default" : "outline"}
                          onClick={() => setIsEditing(!isEditing)}
                          className={`h-11 px-4 ${isEditing ? 'bg-primary ring-2 ring-primary/20' : 'border-[#243F76]/10 dark:border-white/10'}`}
                        >
                          {isEditing ? "Finish Editing" : "Edit Mode"}
                        </Button>
                      )}
                    </div>
                  </div>

                  {showFilters && (
                    <Card className="bg-muted/30 border-[#243F76]/5 dark:border-white/5 animate-in slide-in-from-top-2 duration-200">
                      <CardContent className="p-4 pt-0">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                          {activeTab === "students" ? (
                            <div className="space-y-1.5">
                              <Label className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground ml-1">Course</Label>
                              <Select value={courseFilter} onValueChange={setCourseFilter}>
                                <SelectTrigger className="bg-white dark:bg-zinc-950 border-[#243F76]/10 h-10">
                                  <SelectValue placeholder="Select Course" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="all">All Courses</SelectItem>
                                  {(isStaff ? staffAssignedCourses : courses).map((c) => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          ) : (
                            <div className="space-y-1.5">
                              <Label className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground ml-1">Department</Label>
                              <Select
                                value={isAdmin ? user?.department : departmentFilter}
                                onValueChange={setDepartmentFilter}
                                disabled={isAdmin}
                              >
                                <SelectTrigger className="bg-white dark:bg-zinc-950 border-[#243F76]/10 h-10">
                                  <SelectValue placeholder="Select Department" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="all">All Departments</SelectItem>
                                  {departments
                                    .filter(d => isSuperAdmin || d === user?.department)
                                    .map((d) => (
                                      <SelectItem key={d} value={d}>{d}</SelectItem>
                                    ))}
                                </SelectContent>
                              </Select>
                            </div>
                          )}

                          <div className="space-y-1.5">
                            <Label className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground ml-1">Date</Label>
                            <div className="relative">
                              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                              <Input
                                type="date"
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value)}
                                className="pl-9 bg-white dark:bg-zinc-950 border-[#243F76]/10 h-10"
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {(courseFilter !== "all" || departmentFilter !== "all" || dateFilter !== new Date().toISOString().split('T')[0]) && (
                    <div className="flex flex-wrap gap-2 px-1">
                      {courseFilter !== "all" && activeTab === "students" && (
                        <Badge variant="secondary" className="gap-1 cursor-pointer hover:bg-muted" onClick={() => setCourseFilter("all")}>
                          Course: {courseFilter}
                          <X className="h-3 w-3" />
                        </Badge>
                      )}
                      {departmentFilter !== "all" && activeTab === "staff" && (
                        <Badge variant="secondary" className="gap-1 cursor-pointer hover:bg-muted" onClick={() => setDepartmentFilter("all")}>
                          Dept: {departmentFilter}
                          <X className="h-3 w-3" />
                        </Badge>
                      )}
                      {dateFilter !== new Date().toISOString().split('T')[0] && (
                        <Badge variant="secondary" className="gap-1 cursor-pointer hover:bg-muted" onClick={() => setDateFilter(new Date().toISOString().split('T')[0])}>
                          Date: {dateFilter}
                          <X className="h-3 w-3" />
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Statistics */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
              <Card>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-chart-4/20 text-chart-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{presentCount}</p>
                    <p className="text-sm text-muted-foreground">Present</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/20 text-destructive">
                    <X className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{absentCount}</p>
                    <p className="text-sm text-muted-foreground">Absent</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-chart-2/20 text-chart-2">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{lateCount}</p>
                    <p className="text-sm text-muted-foreground">Late</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Attendance Table */}
            <Card>
              <CardContent className="p-0">
                {activeTab === "students" ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-32">Student ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="w-28">Course</TableHead>
                        <TableHead className="w-32">Date</TableHead>
                        <TableHead className="w-28">Status</TableHead>
                        {isEditing && canEditStudents && <TableHead className="w-40">Change Status</TableHead>}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudentRecords.length > 0 ? (
                        filteredStudentRecords.map((record) => (
                          <TableRow key={record.id}>
                            <TableCell className="font-mono text-sm">{record.User_Id}</TableCell>
                            <TableCell className="font-medium">{record.personName}</TableCell>
                            <TableCell>{record.course}</TableCell>
                            <TableCell className="text-muted-foreground">
                              {new Date(record.date).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Badge className={statusColors[record.status]}>
                                {record.status}
                              </Badge>
                            </TableCell>
                            {isEditing && canEditStudents && (
                              <TableCell>
                                <Select
                                  value={record.status}
                                  onValueChange={(v) =>
                                    updateStudentStatus(record.id, v as AttendanceRecord["status"])
                                  }
                                >
                                  <SelectTrigger className="h-8">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="present">Present</SelectItem>
                                    <SelectItem value="absent">Absent</SelectItem>
                                    <SelectItem value="late">Late</SelectItem>
                                  </SelectContent>
                                </Select>
                              </TableCell>
                            )}
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={isEditing && canEditStudents ? 6 : 5} className="h-32 text-center text-muted-foreground">
                            No attendance records found for the selected filters.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-32">Staff ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="w-44">Department</TableHead>
                        <TableHead className="w-32">Date</TableHead>
                        <TableHead className="w-28">Status</TableHead>
                        {isEditing && isAdmin && <TableHead className="w-40">Change Status</TableHead>}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStaffRecords.length > 0 ? (
                        filteredStaffRecords.map((record) => (
                          <TableRow key={record.id}>
                            <TableCell className="font-mono text-sm">{record.User_Id}</TableCell>
                            <TableCell className="font-medium">{record.personName}</TableCell>
                            <TableCell>{record.department}</TableCell>
                            <TableCell className="text-muted-foreground">
                              {new Date(record.date).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Badge className={statusColors[record.status]}>
                                {record.status}
                              </Badge>
                            </TableCell>
                            {isEditing && isAdmin && (
                              <TableCell>
                                <Select
                                  value={record.status}
                                  onValueChange={(v) =>
                                    updateStaffStatus(record.id, v as AttendanceRecord["status"])
                                  }
                                >
                                  <SelectTrigger className="h-8">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="present">Present</SelectItem>
                                    <SelectItem value="absent">Absent</SelectItem>
                                    <SelectItem value="late">Late</SelectItem>
                                  </SelectContent>
                                </Select>
                              </TableCell>
                            )}
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={isEditing && isAdmin ? 6 : 5} className="h-32 text-center text-muted-foreground">
                            No attendance records found for the selected filters.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "leave" && (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Applicant</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaveRequests.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className="font-medium">{req.personName}</TableCell>
                      <TableCell>{req.role}</TableCell>
                      <TableCell>{req.type}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{req.startDate} to {req.endDate}</TableCell>
                      <TableCell className="text-sm max-w-[200px] truncate" title={req.reason}>{req.reason}</TableCell>
                      <TableCell>
                        <Badge
                          variant={req.status === 'Approved' ? 'default' : req.status === 'Rejected' ? 'destructive' : 'secondary'}
                        >
                          {req.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {req.status === "Pending" && (
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="default" onClick={() => handleAuditLeave(req.id, "Approved")}>
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => handleAuditLeave(req.id, "Rejected")}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                  {leaveRequests.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center h-24 text-muted-foreground">No leave requests found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout >
  );
}
