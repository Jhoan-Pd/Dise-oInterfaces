export default function Home() {
  return (
    <div className="min-h-screen bg-indigo-100 p-6 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md">
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-500 text-sm">Tue Feb 18 2025</span>
            <span className="text-gray-500 text-sm">9:31:25 p.m.</span>
          </div>
          <h1 className="text-xl font-semibold text-gray-800 mb-6">List Tailwind</h1>
          
          {/* Calendar */}
          <div className="grid grid-cols-7 gap-4 mb-6">
            <div className="text-center">
              <div className="text-gray-500 text-sm mb-1">s</div>
              <div className="text-gray-800 font-medium">24</div>
            </div>
            <div className="text-center">
              <div className="text-gray-500 text-sm mb-1">m</div>
              <div className="text-gray-800 font-medium">25</div>
            </div>
            <div className="text-center">
              <div className="text-gray-500 text-sm mb-1">t</div>
              <div className="text-gray-800 font-medium">26</div>
            </div>
            <div className="text-center">
              <div className="text-gray-500 text-sm mb-1">w</div>
              <div className="text-gray-800 font-medium">27</div>
            </div>
            <div className="text-center">
              <div className="text-gray-500 text-sm mb-1">t</div>
              <div className="text-gray-800 font-medium">28</div>
            </div>
            <div className="text-center">
              <div className="text-gray-500 text-sm mb-1">f</div>
              <div className="text-gray-800 font-medium">29</div>
            </div>
            <div className="text-center">
              <div className="text-gray-500 text-sm mb-1">s</div>
              <div className="text-gray-800 font-medium">30</div>
            </div>
          </div>
        </div>

        {/* Tasks */}
        <div className="px-6 pb-6 space-y-3">
          {/* Task 1 - Completed */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-indigo-100 rounded-lg px-4 py-3 flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="flex-1 text-sm text-gray-500 line-through">take out the trash</span>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3">
              <span className="text-xs font-medium text-indigo-800">9:00 AM</span>
            </div>
          </div>

          {/* Task 2 - Completed */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-indigo-100 rounded-lg px-4 py-3 flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="flex-1 text-sm text-gray-500 line-through">do homework</span>
            </div>
            <div className="bg-indigo-100 rounded-lg px-2 py-3">
              <span className="text-xs font-medium text-indigo-800">12:00 PM</span>
            </div>
          </div>

          {/* Task 3 - Pending */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-indigo-100 rounded-lg px-4 py-3 flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-gray-300 rounded-full bg-white"></div>
              <span className="flex-1 text-sm text-gray-700">go to grocery store</span>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3">
              <span className="text-xs font-medium text-indigo-800">1:00 PM</span>
            </div>
          </div>

          {/* Task 4 - Pending */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-indigo-100 rounded-lg px-4 py-3 flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-gray-300 rounded-full bg-white"></div>
              <span className="flex-1 text-sm text-gray-700">run 5 kilometers</span>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3">
              <span className="text-xs font-medium text-indigo-800">4:20 PM</span>
            </div>
          </div>ñ

          {/* Task 5 - Pending */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-indigo-100 rounded-lg px-4 py-3 flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-gray-300 rounded-full bg-white"></div>
              <span className="flex-1 text-sm text-gray-700">load the dishwasher</span>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3">
              <span className="text-xs font-medium text-indigo-800">9:00 PM</span>
            </div>
          </div>

          {/* Task 6 - Pending */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-indigo-100 rounded-lg px-4 py-3 flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-gray-300 rounded-full bg-white"></div>
              <span className="flex-1 text-sm text-gray-700">Take out the trash</span>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3">
              <span className="text-xs font-medium text-indigo-800">9:00 AM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}