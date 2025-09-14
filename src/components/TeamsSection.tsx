import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Users, 
  UserPlus, 
  Search, 
  MessageSquare, 
  Star,
  MapPin,
  Calendar,
  Code,
  Palette,
  Briefcase,
  Zap,
  Target,
  Award,
  Clock,
  TrendingUp,
  Filter,
  MoreHorizontal,
  Eye,
  Edit3
} from "lucide-react";
import { useState } from "react";

export function TeamsSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const myTeams = [
    {
      id: 1,
      name: "AI Innovators",
      description: "Developing climate-focused AI solutions",
      event: "AI Innovation Hackathon",
      members: [
        { id: 1, name: "Alex Chen", role: "Team Lead", avatar: null, skills: ["React", "Node.js", "AI/ML"] },
        { id: 2, name: "Sarah Kim", role: "Designer", avatar: null, skills: ["UI/UX", "Figma", "Prototyping"] },
        { id: 3, name: "Mike Johnson", role: "Developer", avatar: null, skills: ["Python", "TensorFlow", "Backend"] },
        { id: 4, name: "Emma Davis", role: "Data Scientist", avatar: null, skills: ["Python", "R", "Statistics"] }
      ],
      status: "Active",
      progress: 75,
      lastActivity: "2 hours ago",
      category: "Hackathon",
      rating: 4.8,
      completedProjects: 3
    },
    {
      id: 2,
      name: "Web3 Builders",
      description: "Creating decentralized applications for social good",
      event: "Web3 Developer Conference",
      members: [
        { id: 5, name: "David Wilson", role: "Blockchain Dev", avatar: null, skills: ["Solidity", "Web3", "Smart Contracts"] },
        { id: 6, name: "Lisa Zhang", role: "Frontend Dev", avatar: null, skills: ["React", "TypeScript", "Web3.js"] },
        { id: 7, name: "Tom Brown", role: "Product Manager", avatar: null, skills: ["Strategy", "Research", "Analytics"] }
      ],
      status: "Recruiting",
      progress: 60,
      lastActivity: "1 day ago",
      category: "Conference",
      rating: 4.6,
      completedProjects: 2
    }
  ];

  const availableTeams = [
    {
      id: 3,
      name: "Design Thinking Squad",
      description: "User-centered design approach to solving real-world problems",
      event: "Design Innovation Workshop",
      members: [
        { id: 8, name: "Jessica Taylor", role: "UX Lead", avatar: null, skills: ["Design Thinking", "User Research", "Wireframing"] },
        { id: 9, name: "Ryan Garcia", role: "Visual Designer", avatar: null, skills: ["Graphic Design", "Branding", "Illustration"] }
      ],
      openSpots: 2,
      requiredSkills: ["UI/UX", "Prototyping", "User Research"],
      status: "Recruiting",
      category: "Workshop",
      rating: 4.7,
      matchScore: 92
    },
    {
      id: 4,
      name: "Green Tech Solutions",
      description: "Sustainable technology solutions for environmental challenges",
      event: "Sustainability Hackathon",
      members: [
        { id: 10, name: "Maria Rodriguez", role: "Environmental Engineer", avatar: null, skills: ["Environmental Science", "Data Analysis", "Sustainability"] }
      ],
      openSpots: 3,
      requiredSkills: ["Environmental Science", "IoT", "Data Analytics"],
      status: "Recruiting",
      category: "Hackathon",
      rating: 4.5,
      matchScore: 87
    },
    {
      id: 5,
      name: "FinTech Pioneers",
      description: "Revolutionizing financial services with cutting-edge technology",
      event: "FinTech Innovation Challenge",
      members: [
        { id: 11, name: "Andrew Lee", role: "Financial Analyst", avatar: null, skills: ["Finance", "Blockchain", "Analytics"] },
        { id: 12, name: "Sophie Chen", role: "Full-Stack Dev", avatar: null, skills: ["React", "Node.js", "MongoDB"] }
      ],
      openSpots: 2,
      requiredSkills: ["Blockchain", "Smart Contracts", "Financial Modeling"],
      status: "Recruiting",
      category: "Competition",
      rating: 4.9,
      matchScore: 85
    }
  ];

  const aiRecommendations = [
    {
      teamName: "AI Healthcare Team",
      reason: "Perfect match for your ML and healthcare expertise",
      skills: ["Machine Learning", "Healthcare", "Python"],
      matchScore: 95,
      members: 2,
      openSpots: 2
    },
    {
      teamName: "Quantum Computing Group",
      reason: "Your physics background aligns with their needs",
      skills: ["Quantum Computing", "Physics", "Mathematics"],
      matchScore: 89,
      members: 3,
      openSpots: 1
    },
    {
      teamName: "Cybersecurity Warriors",
      reason: "Your security expertise is highly sought after",
      skills: ["Cybersecurity", "Penetration Testing", "Network Security"],
      matchScore: 87,
      members: 2,
      openSpots: 2
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500 text-white';
      case 'Recruiting': return 'bg-blue-500 text-white';
      case 'Completed': return 'bg-purple-500 text-white';
      case 'Inactive': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getSkillIcon = (skill: string) => {
    if (skill.toLowerCase().includes('design') || skill.toLowerCase().includes('ui') || skill.toLowerCase().includes('ux')) {
      return <Palette className="w-4 h-4" />;
    }
    if (skill.toLowerCase().includes('dev') || skill.toLowerCase().includes('code') || skill.toLowerCase().includes('programming')) {
      return <Code className="w-4 h-4" />;
    }
    if (skill.toLowerCase().includes('business') || skill.toLowerCase().includes('strategy')) {
      return <Briefcase className="w-4 h-4" />;
    }
    return <Zap className="w-4 h-4" />;
  };

  const MyTeamCard = ({ team }: { team: any }) => (
    <Card className="hover:shadow-lg transition-all duration-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <CardTitle className="text-lg">{team.name}</CardTitle>
              <Badge className={`${getStatusColor(team.status)} text-xs`}>
                {team.status}
              </Badge>
            </div>
            <CardDescription className="text-sm">
              {team.description}
            </CardDescription>
            <div className="flex items-center text-xs text-muted-foreground mt-2">
              <Calendar className="w-3 h-3 mr-1" />
              {team.event}
            </div>
          </div>
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Team Members */}
        <div>
          <h4 className="text-sm font-semibold mb-2">Team Members ({team.members.length})</h4>
          <div className="space-y-2">
            {team.members.slice(0, 3).map((member: any) => (
              <div key={member.id} className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium truncate">{member.name}</p>
                    <Badge variant="outline" className="text-xs">{member.role}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {member.skills.slice(0, 2).map((skill: string) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {team.members.length > 3 && (
              <p className="text-xs text-muted-foreground">+{team.members.length - 3} more members</p>
            )}
          </div>
        </div>

        {/* Progress and Stats */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Project Progress</span>
            <span>{team.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${team.progress}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="flex items-center justify-center">
              <Star className="w-4 h-4 text-yellow-500 mr-1" />
              <span className="font-semibold">{team.rating}</span>
            </div>
            <p className="text-muted-foreground text-xs">Rating</p>
          </div>
          <div className="text-center">
            <div className="font-semibold">{team.completedProjects}</div>
            <p className="text-muted-foreground text-xs">Projects</p>
          </div>
          <div className="text-center">
            <div className="font-semibold text-green-600">{team.lastActivity}</div>
            <p className="text-muted-foreground text-xs">Last Active</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2 border-t">
          <Button size="sm" className="flex-1">
            <MessageSquare className="w-4 h-4 mr-1" />
            Chat
          </Button>
          <Button size="sm" variant="outline">
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
          <Button size="sm" variant="outline">
            <Edit3 className="w-4 h-4 mr-1" />
            Manage
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const AvailableTeamCard = ({ team }: { team: any }) => (
    <Card className="hover:shadow-lg transition-all duration-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <CardTitle className="text-lg">{team.name}</CardTitle>
              <Badge className="bg-green-100 text-green-800 text-xs">
                {team.openSpots} spots open
              </Badge>
            </div>
            <CardDescription className="text-sm">
              {team.description}
            </CardDescription>
            <div className="flex items-center text-xs text-muted-foreground mt-2">
              <Calendar className="w-3 h-3 mr-1" />
              {team.event}
            </div>
          </div>
          <div className="text-right">
            <Badge className="bg-blue-100 text-blue-800 text-xs mb-1">
              {team.matchScore}% Match
            </Badge>
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 mr-1" />
              <span className="text-sm font-semibold">{team.rating}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Current Members */}
        <div>
          <h4 className="text-sm font-semibold mb-2">Current Members ({team.members.length})</h4>
          <div className="space-y-2">
            {team.members.map((member: any) => (
              <div key={member.id} className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium truncate">{member.name}</p>
                    <Badge variant="outline" className="text-xs">{member.role}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {member.skills.slice(0, 2).map((skill: string) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Required Skills */}
        <div>
          <h4 className="text-sm font-semibold mb-2">Looking for</h4>
          <div className="flex flex-wrap gap-2">
            {team.requiredSkills.map((skill: string) => (
              <Badge key={skill} variant="outline" className="text-xs">
                {getSkillIcon(skill)}
                <span className="ml-1">{skill}</span>
              </Badge>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2 border-t">
          <Button size="sm" className="flex-1">
            <UserPlus className="w-4 h-4 mr-1" />
            Request to Join
          </Button>
          <Button size="sm" variant="outline">
            <MessageSquare className="w-4 h-4 mr-1" />
            Contact
          </Button>
          <Button size="sm" variant="outline">
            <Eye className="w-4 h-4 mr-1" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teams & Collaboration</h1>
          <p className="text-muted-foreground">Find teammates and manage your collaborative projects</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Create Team
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search teams by name, skills, or event..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <Card className="border-blue-200 bg-blue-50/50 dark:bg-blue-900/10">
        <CardHeader>
          <CardTitle className="flex items-center text-blue-700 dark:text-blue-400">
            <Zap className="w-5 h-5 mr-2" />
            AI-Powered Team Recommendations
          </CardTitle>
          <CardDescription>Teams that match your skills and interests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {aiRecommendations.map((rec, index) => (
              <Card key={index} className="border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-blue-100 text-blue-800 text-xs">
                      {rec.matchScore}% Match
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Users className="w-3 h-3 mr-1" />
                      {rec.members}/{rec.members + rec.openSpots}
                    </div>
                  </div>
                  <h4 className="font-semibold text-sm mb-1">{rec.teamName}</h4>
                  <p className="text-xs text-muted-foreground mb-3">{rec.reason}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {rec.skills.slice(0, 2).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <Button size="sm" className="w-full">
                    <UserPlus className="w-3 h-3 mr-1" />
                    Apply
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Teams Tabs */}
      <Tabs defaultValue="my-teams" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="my-teams" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>My Teams ({myTeams.length})</span>
          </TabsTrigger>
          <TabsTrigger value="available" className="flex items-center space-x-2">
            <UserPlus className="w-4 h-4" />
            <span>Join a Team ({availableTeams.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my-teams" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myTeams.map((team) => (
              <MyTeamCard key={team.id} team={team} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="available" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableTeams.map((team) => (
              <AvailableTeamCard key={team.id} team={team} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">5</h3>
            <p className="text-sm text-muted-foreground">Active Teams</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">12</h3>
            <p className="text-sm text-muted-foreground">Completed Projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Star className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">4.7</h3>
            <p className="text-sm text-muted-foreground">Team Rating</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">23</h3>
            <p className="text-sm text-muted-foreground">Collaborations</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}