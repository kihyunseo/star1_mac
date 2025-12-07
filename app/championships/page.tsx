import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy } from "lucide-react"

// 임시 데이터 (추후 Prisma로 교체)
const championships = [
  {
    id: "1",
    season: 1,
    year: 2024,
    winner: {
      nickname: "FlaSh",
      race: "TERRAN",
    },
    description: "2024 봄 시즌",
  },
  {
    id: "2",
    season: 2,
    year: 2024,
    winner: {
      nickname: "Jaedong",
      race: "ZERG",
    },
    description: "2024 여름 시즌",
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

// 우승 횟수 계산
const getChampionshipCounts = () => {
  const counts: Record<string, number> = {}
  championships.forEach((championship) => {
    const name = championship.winner.nickname
    counts[name] = (counts[name] || 0) + 1
  })
  return Object.entries(counts)
    .map(([nickname, count]) => ({
      nickname,
      count,
      race: championships.find((c) => c.winner.nickname === nickname)?.winner.race || "",
    }))
    .sort((a, b) => b.count - a.count)
}

export default function ChampionshipsPage() {
  const leaderboard = getChampionshipCounts()

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl font-bold mb-4">종족최강전</h1>
          <p className="text-xl text-gray-600">역대 우승자 기록</p>
        </div>

        {/* Leaderboard */}
        <div className="mb-16">
          <h2 className="font-heading text-3xl font-bold mb-6 text-center">명예의 전당</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {leaderboard.map((player, index) => (
              <Card key={player.nickname} className="group hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold text-gray-400">#{index + 1}</div>
                      <div>
                        <CardTitle className="font-heading text-2xl">{player.nickname}</CardTitle>
                        <p className={`text-sm font-semibold bg-gradient-to-r ${getRaceColor(player.race)} bg-clip-text text-transparent`}>
                          {getRaceKorean(player.race)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="w-8 h-8 text-yellow-500" />
                      <span className="text-3xl font-bold text-yellow-600">{player.count}</span>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Championship History */}
        <div>
          <h2 className="font-heading text-3xl font-bold mb-6 text-center">시즌별 기록</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {championships.map((championship) => (
              <Card key={championship.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                {/* Background gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${getRaceColor(championship.winner.race)} opacity-5`} />

                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <CardDescription className="text-sm font-semibold">
                      {championship.year}년 시즌 {championship.season}
                    </CardDescription>
                    <Trophy className="w-6 h-6 text-yellow-500" />
                  </div>
                  <CardTitle className="font-heading text-2xl">{championship.winner.nickname}</CardTitle>
                  <p className={`text-sm font-semibold bg-gradient-to-r ${getRaceColor(championship.winner.race)} bg-clip-text text-transparent`}>
                    {getRaceKorean(championship.winner.race)}
                  </p>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-sm text-gray-600">{championship.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {championships.length === 0 && (
          <div className="text-center py-16">
            <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">아직 진행된 종족최강전이 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  )
}
