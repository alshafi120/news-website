import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, BarChart3, Users, MessageCircle } from 'lucide-react';

const InteractiveZone = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [pollVote, setPollVote] = useState(null);

  // بيانات استطلاع الرأي
  const pollData = {
    question: "ما رأيك في الإجراءات الاقتصادية الجديدة؟",
    options: [
      { id: 1, text: "مؤيد بشدة", votes: 45, color: "bg-green-500" },
      { id: 2, text: "مؤيد", votes: 30, color: "bg-blue-500" },
      { id: 3, text: "محايد", votes: 15, color: "bg-yellow-500" },
      { id: 4, text: "معارض", votes: 10, color: "bg-red-500" }
    ],
    totalVotes: 1250
  };

  const handleVote = (optionId) => {
    setPollVote(optionId);
  };

  const toggleVideo = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  const toggleAudio = () => {
    setIsAudioPlaying(!isAudioPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          المحتوى التفاعلي
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          شارك رأيك واستمع لآخر التحليلات
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* استطلاع الرأي */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors duration-300">
          <div className="flex items-center mb-4">
            <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400 ml-2" />
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
              استطلاع اليوم
            </h3>
          </div>

          <div className="mb-6">
            <h4 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-4 leading-relaxed">
              {pollData.question}
            </h4>

            <div className="space-y-3">
              {pollData.options.map((option) => {
                const percentage = Math.round((option.votes / pollData.totalVotes) * 100);
                const isSelected = pollVote === option.id;

                return (
                  <div key={option.id} className="relative">
                    <button
                      onClick={() => handleVote(option.id)}
                      className={`w-full text-right p-3 rounded-lg border-2 transition-all duration-200 ${
                        isSelected
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                          {option.text}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {percentage}%
                        </span>
                      </div>
                      
                      {/* شريط التقدم */}
                      <div className="mt-2 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full ${option.color} transition-all duration-500`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center">
                <Users className="w-4 h-4 ml-1" />
                <span>{pollData.totalVotes.toLocaleString()} صوت</span>
              </div>
              {pollVote && (
                <span className="text-green-600 dark:text-green-400 font-medium">
                  تم تسجيل صوتك ✓
                </span>
              )}
            </div>
          </div>
        </div>

        {/* فيديو قصير */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-300">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <Play className="w-6 h-6 text-red-600 dark:text-red-400 ml-2" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                فيديو اليوم
              </h3>
            </div>
          </div>

          <div className="relative">
            {/* صورة مصغرة للفيديو */}
            <div className="relative bg-gray-900 h-48 flex items-center justify-center">
              <img
                src="/src/assets/images/politics_news.jpg"
                alt="فيديو اليوم"
                className="w-full h-full object-cover opacity-70"
              />
              
              {/* أزرار التحكم */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={toggleVideo}
                  className="bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full p-4 transition-all duration-200 group"
                >
                  {isVideoPlaying ? (
                    <Pause className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                  ) : (
                    <Play className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                  )}
                </button>
              </div>

              {/* زر كتم الصوت */}
              <button
                onClick={toggleMute}
                className="absolute bottom-4 left-4 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors duration-200"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-white" />
                ) : (
                  <Volume2 className="w-4 h-4 text-white" />
                )}
              </button>

              {/* مؤشر الوقت */}
              <div className="absolute bottom-4 right-4 bg-black/50 px-2 py-1 rounded text-white text-sm">
                {isVideoPlaying ? "02:15" : "05:30"}
              </div>
            </div>

            <div className="p-4">
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                تحليل الوضع الاقتصادي الحالي
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                نظرة شاملة على التطورات الاقتصادية وتأثيرها على المواطنين
              </p>
            </div>
          </div>
        </div>

        {/* بودكاست صوتي */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors duration-300">
          <div className="flex items-center mb-4">
            <Volume2 className="w-6 h-6 text-purple-600 dark:text-purple-400 ml-2" />
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
              بودكاست الأسبوع
            </h3>
          </div>

          <div className="space-y-4">
            {/* معلومات البودكاست */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Volume2 className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                حديث الساعة
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                مع الصحفي أحمد محمد
              </p>
            </div>

            {/* أزرار التحكم */}
            <div className="flex items-center justify-center space-x-4 rtl:space-x-reverse">
              <button
                onClick={toggleAudio}
                className="bg-purple-600 hover:bg-purple-700 text-white rounded-full p-3 transition-colors duration-200"
              >
                {isAudioPlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6" />
                )}
              </button>
            </div>

            {/* شريط التقدم */}
            <div className="space-y-2">
              <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-purple-600 h-full transition-all duration-300"
                  style={{ width: isAudioPlaying ? '35%' : '0%' }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>{isAudioPlaying ? "07:30" : "00:00"}</span>
                <span>21:45</span>
              </div>
            </div>

            {/* وصف الحلقة */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                نناقش في هذه الحلقة أهم الأحداث السياسية والاقتصادية التي شهدتها المنطقة هذا الأسبوع
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* قسم التعليقات السريعة */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 transition-colors duration-300">
        <div className="flex items-center justify-center mb-6">
          <MessageCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 ml-2" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            شاركنا رأيك
          </h3>
        </div>

        <div className="max-w-2xl mx-auto">
          <textarea
            placeholder="اكتب تعليقك هنا..."
            className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200 transition-colors duration-300"
            rows="3"
          ></textarea>
          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              0/280 حرف
            </span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">
              نشر التعليق
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveZone;

