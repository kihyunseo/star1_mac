import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Users, Mic } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Layered background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.8)_0%,transparent_50%)]" />

        {/* Blur shapes for depth */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400/30 rounded-full blur-3xl animate-pulse" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            MAC 길드
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-8">
            스타크래프트 1을 사랑하는 사람들의 커뮤니티
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:opacity-90 text-white" asChild>
              <Link href="/members">길드원 보기</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-2" asChild>
              <Link href="/championships">종족최강전</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">길드 소개</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="group relative overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-pink-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <CardHeader className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="font-heading text-2xl font-bold">길드원</CardTitle>
                <CardDescription className="text-base">
                  열정적인 스타크래프트 1 플레이어들이 모인 커뮤니티
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 2 */}
            <Card className="group relative overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-pink-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <CardHeader className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="font-heading text-2xl font-bold">종족최강전</CardTitle>
                <CardDescription className="text-base">
                  테란, 저그, 프로토스의 자존심을 건 대결
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3 */}
            <Card className="group relative overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-pink-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <CardHeader className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="font-heading text-2xl font-bold">음성 채팅</CardTitle>
                <CardDescription className="text-base">
                  실시간으로 소통하며 함께 게임을 즐기세요
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-pink-500">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="font-heading text-4xl font-bold mb-4">지금 바로 참여하세요</h2>
          <p className="text-xl mb-8 opacity-90">MAC 길드와 함께 스타크래프트의 추억을 되살려보세요</p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/voice">음성 채팅 입장</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
