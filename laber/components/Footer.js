function Footer() {
  try {
    return (
      <footer className="bg-[var(--text-dark)] text-white py-8" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">© 2025 Labour Payment & Attendance Tracker. All rights reserved.</p>
          <p className="text-sm opacity-75">Developed by <span className="font-semibold text-[var(--secondary-color)]">Vedant Rajput</span></p>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}