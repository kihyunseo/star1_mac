import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, MicOff, Users } from "lucide-react"

export default function VoicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl font-bold mb-4">음성 채팅</h1>
          <p className="text-xl text-gray-600">실시간으로 소통하며 함께 즐기세요</p>
        </div>

        {/* Coming Soon Message */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                <Mic className="w-10 h-10 text-white" />
              </div>
            </div>
            <CardTitle className="font-heading text-3xl text-center">음성 채팅 준비 중</CardTitle>
            <CardDescription className="text-center text-base">
              LiveKit 기반 실시간 음성 채팅 기능을 준비하고 있습니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold mb-2">제공 예정 기능</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span>페이지 입장 시 자동 음성 채팅방 연결</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span>마이크 ON/OFF 제어</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span>참여자 목록 실시간 표시</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span>고품질 WebRTC 기반 음성 통신</span>
                  </li>
                </ul>
              </div>

              <div className="text-center pt-4">
                <p className="text-sm text-gray-500">곧 만나요! 🎮</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card className="text-center">
            <CardHeader>
              <Mic className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <CardTitle className="text-lg">고품질 음성</CardTitle>
              <CardDescription>WebRTC 기반 낮은 지연시간</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Users className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <CardTitle className="text-lg">다중 참여</CardTitle>
              <CardDescription>여러 명이 동시에 소통 가능</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <MicOff className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <CardTitle className="text-lg">간편한 제어</CardTitle>
              <CardDescription>원클릭 마이크 ON/OFF</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  )
}
