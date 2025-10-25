function Header() {
  try {
    const navigateToPage = (page) => {
      if (page === 'home') {
        window.location.href = 'index.html';
      } else {
        window.location.href = `${page}.html`;
      }
    };

    return (
      <header className="bg-white shadow-md sticky top-0 z-50" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg bg-[var(--secondary-color)] flex items-center justify-center">
                <div className="icon-briefcase text-2xl text-white"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[var(--primary-color)]">Labour Tracker</h1>
                <p className="text-xs text-gray-600">Payment & Attendance</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              <button onClick={() => navigateToPage('home')} className="nav-link">Home</button>
              <button onClick={() => navigateToPage('add-labour')} className="nav-link">Add Labour</button>
              <button onClick={() => navigateToPage('attendance')} className="nav-link">Attendance</button>
              <button onClick={() => navigateToPage('payment')} className="nav-link">Payment Records</button>
              <button onClick={() => navigateToPage('summary')} className="nav-link">Summary</button>
              <button onClick={() => navigateToPage('about')} className="nav-link">About</button>
            </nav>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}