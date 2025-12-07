import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// 임시 데이터 (추후 Prisma로 교체)
const members = [
  {
    id: "1",
    nickname: "FlaSh",
    race: "TERRAN",
    profileImage: null,
    joinDate: "2024-01-01",
  },
  {
    id: "2",
    nickname: "Jaedong",
    race: "ZERG",
    profileImage: null,
    joinDate: "2024-01-05",
  },
  {
    id: "3",
    nickname: "Bisu",
    race: "PROTOSS",
    profileImage: null,
    joinDate: "2024-01-10",
  },
]

const getRaceColor = (race: string) => {
  switch (race) {
    case "TERRAN":
      return "from-blue-400 to-blue-600"
    case "ZERG":
      return "from-purple-400 to-purple-600"
    case "PROTOSS":
      return "from-yellow-400 to-yellow-600"
    default:
      return "from-gray-400 to-gray-600"
  }
}

const getRaceKorean = (race: string) => {
  switch (race) {
    case "TERRAN":
      return "테란"
    case "ZERG":
      return "저그"
    case "PROTOSS":
      return "프로토스"
    default:
      return race
  }
}

export default function MembersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl font-bold mb-4">길드원</h1>
          <p className="text-xl text-gray-600">MAC 길드의 멤버들을 소개합니다</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member) => (
            <Card key={member.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {/* Profile Image Placeholder */}
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getRaceColor(member.race)} flex items-center justify-center text-white text-2xl font-bold`}>
                    {member.nickname.charAt(0)}
                  </div>
                  <div>
                    <CardTitle className="font-heading text-2xl">{member.nickname}</CardTitle>
                    <p className={`text-sm font-semibold bg-gradient-to-r ${getRaceColor(member.race)} bg-clip-text text-transparent`}>
                      {getRaceKorean(member.race)}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  가입일: {new Date(member.joinDate).toLocaleDateString('ko-KR')}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {members.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">아직 등록된 길드원이 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  )
}
