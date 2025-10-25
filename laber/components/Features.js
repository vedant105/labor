function Features() {
  try {
    const features = [
      { icon: 'user-plus', title: 'Add Labour', desc: 'Easy registration of workers with complete details' },
      { icon: 'calendar-check', title: 'Track Attendance', desc: 'Mark daily attendance with flexible options' },
      { icon: 'wallet', title: 'Manage Payments', desc: 'Calculate wages and track payment status' },
      { icon: 'chart-bar', title: 'View Reports', desc: 'Comprehensive summaries and analytics' }
    ];

    return (
      <section className="py-16 bg-white" data-name="features" data-file="components/Features.js">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[var(--primary-color)]">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--secondary-color)] bg-opacity-10 flex items-center justify-center">
                  <div className={`icon-${feature.icon} text-3xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}