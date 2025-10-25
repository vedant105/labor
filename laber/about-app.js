function AboutApp() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-[var(--primary-color)]">About Labour Payment & Attendance Tracker</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-[var(--primary-color)]">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Labour Payment & Attendance Tracker is designed to simplify workforce management for businesses across various sectors including farming, construction, transport, and more. Our goal is to provide an efficient, user-friendly solution for tracking labour attendance and managing wage payments.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-[var(--primary-color)]">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="icon-check-circle text-xl text-[var(--secondary-color)] mt-1"></div>
                <div>
                  <h3 className="font-semibold">Easy Labour Registration</h3>
                  <p className="text-sm text-gray-600">Add and manage worker details with complete information</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="icon-check-circle text-xl text-[var(--secondary-color)] mt-1"></div>
                <div>
                  <h3 className="font-semibold">Daily Attendance Tracking</h3>
                  <p className="text-sm text-gray-600">Mark presence, absence, or half-day attendance</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="icon-check-circle text-xl text-[var(--secondary-color)] mt-1"></div>
                <div>
                  <h3 className="font-semibold">Automated Wage Calculation</h3>
                  <p className="text-sm text-gray-600">Automatically calculate earnings based on attendance</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="icon-check-circle text-xl text-[var(--secondary-color)] mt-1"></div>
                <div>
                  <h3 className="font-semibold">Payment Management</h3>
                  <p className="text-sm text-gray-600">Track paid and pending amounts for each worker</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-[var(--primary-color)]">How It Works</h2>
            <ol className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold text-[var(--secondary-color)] mr-3">1.</span>
                <span>Register your labourers with their basic details and daily wage rates</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-[var(--secondary-color)] mr-3">2.</span>
                <span>Mark daily attendance as present, absent, or half-day</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-[var(--secondary-color)] mr-3">3.</span>
                <span>View automatically calculated earnings based on attendance records</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-[var(--secondary-color)] mr-3">4.</span>
                <span>Make payments and track pending amounts for each worker</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-[var(--secondary-color)] mr-3">5.</span>
                <span>Monitor overall statistics and payment distribution through the summary dashboard</span>
              </li>
            </ol>
          </div>

          <div className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] rounded-lg shadow-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-3">Developed by Vedant Rajput</h2>
            <p className="text-lg opacity-90">Making labour management simple and efficient</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AboutApp />);