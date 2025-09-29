import ChallengeCard from '../ChallengeCard'

const mockChallenges = [
  {
    id: "1",
    title: "Urban Tree Photography",
    description: "Take photos of 5 different tree species in your neighborhood",
    category: "photography" as const,
    difficulty: "easy" as const,
    points: 100,
    deadline: "3 days left",
    progress: 3,
    maxProgress: 5,
    participants: 847,
    location: "Citywide"
  },
  {
    id: "2", 
    title: "Community Planting Day",
    description: "Participate in local tree planting initiative",
    category: "planting" as const,
    difficulty: "medium" as const,
    points: 250,
    deadline: "1 week left",
    progress: 1,
    maxProgress: 1,
    participants: 156,
    location: "Central Park"
  },
  {
    id: "3",
    title: "Tree Care Expert",
    description: "Complete advanced tree health assessment course",
    category: "education" as const,
    difficulty: "hard" as const,
    points: 500,
    deadline: "2 weeks left", 
    progress: 7,
    maxProgress: 10,
    participants: 89,
  }
]; //todo: remove mock functionality

export default function ChallengeCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {mockChallenges.map(challenge => (
        <ChallengeCard key={challenge.id} challenge={challenge} />
      ))}
    </div>
  )
}