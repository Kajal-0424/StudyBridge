export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500">
      <div className="container mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} StudyBridge. All rights reserved.</p>
      </div>
    </footer>
  );
}
