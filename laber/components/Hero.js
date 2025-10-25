function Hero() {
  try {
    return (
      <section className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white py-20" data-name="hero" data-file="components/Hero.js">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">Smart Way to Manage Labour Work & Wages</h1>
            <p className="text-xl mb-8 opacity-90">Track attendance, manage payments, and organize your workforce efficiently with our comprehensive labour management system.</p>
            <div className="flex justify-center space-x-4">
              <button onClick={() => window.location.href = 'add-labour.html'} className="bg-white text-[var(--primary-color)] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300">
                Get Started
              </button>
              <button onClick={() => window.location.href = 'summary.html'} className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[var(--primary-color)] transition-all duration-300">
                View Summary
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}