export default function Footer() {
  return (
    <footer className="bg-primary/90 text-primary-foreground/70">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} AutoPartHub. تمامی حقوق محفوظ است.</p>
      </div>
    </footer>
  );
}
