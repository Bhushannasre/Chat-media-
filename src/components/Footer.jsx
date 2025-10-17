export default function Footer() {
  return (
    <footer className="bg-white py-4 mt-8">
      <div className="max-w-6xl mx-auto text-sm text-gray-600 flex justify-between items-center px-6">
        <div>
          <a href="#">About Us</a> · <a href="#">Privacy Policy</a> · <a href="#">Terms</a> · <a href="#">Contact</a>
        </div>
        <div>
          <span className="mr-2">© {new Date().getFullYear()} Chat Media</span>
        </div>
      </div>
    </footer>
  );
}
